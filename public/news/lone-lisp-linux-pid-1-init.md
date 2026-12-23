# Lone Lisp now runs as Linux PID 1 without libc

Lone, a freestanding Lisp interpreter designed by Matheus Moreira to run directly on Linux, has demonstrated a working boot as **PID 1**. [Announced on 22 December](https://news.ycombinator.com/item?id=51011417), the milestone brings Lisp into the earliest stage of Linux userspace: mounting virtual filesystems, starting a child process and collecting its exit status.

Lone depends on no other userspace libraries, including libc. Its interpreter implements its own memory allocator and garbage collector, and exposes Linux system calls directly to Lisp programs through an intrinsic module. A [native executable](/blog/what-is-a-native-build/) can still rely on a standard library for these facilities; Lone supplies them itself.

## Booting Linux with a Lisp program

The [boot script](https://github.com/lone-lang/lone/blob/master/examples/boot.bash) builds the interpreter, embeds the init program into the executable, and creates a 32 MiB ext4 disk image whose only executable is `/lone`.

QEMU starts an x86-64 Linux kernel with `init=lone`, so the kernel loads the interpreter directly from the root filesystem. There is no shell, dynamic loader or initramfs in the example.

How does Lone find the Lisp code it needs to execute? Its `lone-embed` tool adds an [ELF segment](https://github.com/lone-lang/lone/blob/master/documentation/tools/lone-embed/segment.md) after compilation. A normal `PT_LOAD` program header maps the embedded data into memory, while a custom `PT_LONE` header tells the interpreter where the program and its configuration are located.

This means that the init program is part of the executable itself. Lone reads the embedded code without opening a source file or using standard input for its program.

## Bringing up a minimal userspace

An application usually inherits three open file descriptors for standard input, output and error. In the maintainer's QEMU example, Lone starts with the kernel's console disabled, and all three descriptors are closed.

Before it can print anything, the init program opens the root directory and the first serial device. The serial port then serves as its output channel. The rest of the setup is visible in the [init program](https://github.com/lone-lang/lone/blob/master/examples/init.ln):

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

The two zeroes indicate that both mounts succeeded. The raw wait status, 10752 (0x2a00), encodes the child's intentional exit code of 42 in bits 8–15. The matching child and reaped PIDs show that init collected that process.

Lone then pauses until the guest is stopped instead of leaving PID 1 by returning from the program.

## Why running as PID 1 matters

PID 1 is the first userspace process started by the Linux kernel. It has responsibilities beyond starting applications, including collecting the exit status of orphaned children it adopts. If the system's init process exits, the kernel panics.

Lone's demonstration reaps one child. Turning it into an init system capable of managing a complete Linux userspace would also require device setup, ongoing service supervision and coordinated shutdown. The interpreter supports x86-64 and AArch64, though the boot example currently targets x86-64.

The milestone moves Lisp into the work normally done by an init program, rather than just applications within an existing Linux environment. The AGPL-licensed [project](https://github.com/lone-lang/lone) includes the `examples/boot.bash` script for reproducing the demonstration with QEMU, an x86-64 kernel with the required built-in drivers and a local build of Lone.
