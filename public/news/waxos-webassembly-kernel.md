# Waxos now runs its WebAssembly kernel in a browser

[Waxos](https://github.com/serprex/waxos) has a new kernel written in **WebAssembly**. The experimental operating system now runs the same kernel in a browser tab, in QEMU and on Linux.

Type `ls /bin | nl` in the [Waxos browser shell](https://serprex.github.io/waxos/?layer=posix-xsi-dev) and you’ll get a numbered list of programs. The **pipe** sends the output of `ls` to `nl`, which adds a line number to each entry.

In the [original browser version](https://github.com/serprex/waxos/blob/e94e2696dd1ab7b6ea042a7cbc389e3de5a2fe9967318da4076a9aff7337848a/readme.md#in-a-browser), JavaScript handled pipes between commands. The [Waxos kernel](https://github.com/serprex/waxos/blob/main/os/fd.wa) now manages the pipe and the processes at both ends.

## How does the same kernel run in QEMU and a browser?

In QEMU, Waxos compiles WebAssembly programs to machine code for the emulated processor. On x86-64 Linux, the kernel can run as an ordinary process, so you can skip QEMU.

In the browser, Waxos builds its own kernel from source each time the page loads. The kernel runs in a **web worker** and compiles each program into another WebAssembly module for the browser to execute.

Waxos can therefore run in a tab without booting Linux. Other projects, including [Undroid’s Android demo](/news/undroid-run-android-apks-in-browser/), bring the Linux kernel itself into the browser by compiling it to WebAssembly.

## What can you run on Waxos?

In a [December 28 update](https://news.ycombinator.com/item?id=51096214), the developer said Waxos can now run **Doom and NetSurf** from its new package repository, Chandlery. The default Waxos distribution, Waxwing, uses `wick` to [install packages and their dependencies](https://github.com/serprex/waxos/tree/main/candles).

The [NetSurf 3.12 browser](https://github.com/serprex/chandlery/blob/main/candles/netsurf/candle.sh) opens web pages with JavaScript off by default. The [Doom port](https://github.com/serprex/chandlery/blob/main/candles/doom/candle.sh) pairs DoomGeneric with levels from **Freedoom: Phase 1**.

You can [play Doom in the Waxos demo](https://serprex.github.io/waxos/?layer=doom). The demo requires WebAssembly JavaScript Promise Integration (JSPI). Reloading the tab clears the session’s files, including saved games.
