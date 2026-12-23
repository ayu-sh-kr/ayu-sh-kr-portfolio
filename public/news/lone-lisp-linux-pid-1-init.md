# Lone Lisp now runs as Linux PID 1 without libc

Lone, a freestanding Lisp interpreter designed by Matheus Moreira to run directly on Linux, can now run as **PID 1**, the first userspace process launched by the Linux kernel. [Announced on 22 December](https://news.ycombinator.com/item?id=51011417), the milestone brings Lisp into the earliest stage of Linux userspace: mounting virtual filesystems, starting a child process and collecting its exit status.

Lone runs without the C standard library (libc) or other userspace libraries. The interpreter provides its own memory allocator and garbage collector, and exposes Linux system calls directly to Lisp code. A [native executable](/blog/what-is-a-native-build/) can still depend on libc for system-call wrappers and memory allocation; Lone implements those facilities itself.

## Booting Linux with a Lisp program

The [boot script](https://github.com/lone-lang/lone/blob/master/examples/boot.bash) builds the interpreter, embeds the init program into the executable, and creates a 32 MiB ext4 disk image whose only executable is `/lone`.

QEMU starts an x86-64 Linux kernel with `init=lone`, so the kernel loads the interpreter directly from the root filesystem. There is no shell, dynamic loader or initramfs in the example.

The `lone-embed` tool supplies the Lisp code by adding an [ELF segment](https://github.com/lone-lang/lone/blob/master/documentation/tools/lone-embed/segment.md) after compilation. A standard `PT_LOAD` header instructs Linux to map the embedded data into memory; a custom `PT_LONE` header tells the interpreter where that data begins and how much to read.

The embedded configuration tells Lone to skip filesystem module searches and read the Lisp program from the segment rather than standard input. The root filesystem therefore needs just one executable for the demonstration.

![The Linux kernel loads Lone from an ext4 root disk in QEMU and maps its embedded Lisp program. Lone runs as PID 1 above the kernel, calling Linux directly to mount procfs and sysfs and to create and reap a child process.](/news/assets/lone-lisp-linux-pid-1-init/boot-architecture.svg)

## Bringing up a minimal userspace

Most applications start with three open file descriptors: standard input, output and error. In the maintainer's QEMU example, the kernel boots with `console=null`, and Lone finds all three descriptors closed.

Lone opens the root directory and the first serial device, `/dev/ttyS0`. Linux assigns the lowest unused file descriptors, so the root directory gets descriptor 0 and the serial port gets descriptor 1. That gives the interpreter an output channel before it has a shell or logging service. The rest of the setup is visible in the [init program](https://github.com/lone-lang/lone/blob/master/examples/init.ln):

- Invoke `mount` to establish procfs at `/proc` and sysfs at `/sys`.
- Create a child process with `fork`.
- Collect the child's termination status with `wait4`.

Here is a shortened excerpt from the maintainer's documented run on x86-64 Linux 7.3.8:

```text
(pid 1)
(proc 0 /sysfs 0)
(child 63)
(reaped 63 status 10752)
```

The two zeroes indicate that both mounts succeeded. The raw wait status, 10752 (0x2a00), encodes the child's intentional exit code of 42 in bits 8–15. The matching process IDs show that init successfully reaped the child.

The example then calls `pause`, leaving init alive while the operator inspects the output.

## Why running as PID 1 matters

A system init process has responsibilities beyond launching applications. When an orphaned process is reparented to PID 1, init must eventually collect its termination status. The kernel panics if the system's init process terminates.

Lone's demonstration reaps a single child. Managing a complete Linux system would also require device setup, ongoing process reaping, service supervision and coordinated shutdown. The interpreter supports x86-64 and AArch64, though the boot example currently targets x86-64.

The milestone establishes that a self-contained Lisp program can perform the work of early Linux userspace. The AGPL-licensed [project](https://github.com/lone-lang/lone) includes `examples/boot.bash` to build Lone and reproduce the demonstration in QEMU with a compatible x86-64 Linux kernel.
