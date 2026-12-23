# Lone Lisp now runs as Linux PID 1 without libc

Lone, a freestanding Lisp interpreter designed by Matheus Moreira to run directly on Linux, has demonstrated a working boot as **PID 1**. [Announced on 22 December](https://news.ycombinator.com/item?id=51011417), the milestone brings Lisp into the earliest stage of Linux userspace: mounting virtual filesystems, starting a child process and collecting its exit status.

Lone has no runtime dependencies, including the C standard library. Its interpreter implements its own memory allocator and garbage collector, and exposes Linux system calls directly to Lisp programs through an intrinsic module. Even a [native executable](/blog/what-is-a-native-build/) can rely on libc; Lone takes the additional step of implementing its own runtime facilities.

## Booting Linux with a Lisp program

The [boot script](https://github.com/lone-lang/lone/blob/master/examples/boot.bash) builds the interpreter and embeds the init program into the executable using a custom ELF segment. It then creates a 32 MiB ext4 disk image whose only executable is `/lone`.

QEMU starts an x86-64 Linux kernel with `init=lone`, so the kernel loads the interpreter directly from the root filesystem. There is no shell, dynamic loader or initramfs in the example. The embedded Lisp program begins executing without needing a separate source file.

The sequence is visible in the project's [init program](https://github.com/lone-lang/lone/blob/master/examples/init.ln):

- Inspect the inherited process parameters and file descriptors, then open the serial port for output.
- Invoke `mount` to establish procfs at `/proc` and sysfs at `/sys`.
- Create a process with `fork`, then collect its exit status with `wait4`.

In the maintainer's documented QEMU run, both mounts succeeded and the parent reaped the child, which deliberately exited with code 42. The program then waits for the user to stop the virtual machine, keeping PID 1 alive in the meantime.

## Why running as PID 1 matters

PID 1 is the first userspace process started by the Linux kernel. It has responsibilities beyond starting applications, including collecting the exit status of orphaned children it adopts. If the system's init process exits, the kernel panics.

Lone's demonstration reaps one child; turning it into a general-purpose init system would also require device setup, ongoing service supervision and coordinated shutdown. The interpreter supports x86-64 and AArch64, though the boot example currently targets x86-64.

The experiment brings Lisp beyond writing applications that run inside an existing Linux environment. It can now take on part of the work that prepares that environment. The AGPL-licensed [project](https://github.com/lone-lang/lone) includes the boot script and instructions for reproducing the demonstration with a compatible kernel in QEMU.
