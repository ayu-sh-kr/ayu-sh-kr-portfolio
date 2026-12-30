# Zero C# skips the .NET runtime. MicroVM.NET runs OCI images without Docker

[Zero C#](https://github.com/OnurGumus/zero-csharp) compiles **C# and F#** into programs that run without the .NET runtime or a garbage collector. On 29 December, its developer Onur Gumus [released Beacon](https://github.com/OnurGumus/zero-csharp/pull/740), a first-person maze game that shows how small a C# program can be in a browser. The whole game takes **3,331 bytes uncompressed**.

On the same day, [MicroVM.NET released version 1.0.0](https://github.com/Vake93/MicroVM.NET/commit/e3bc26d19525d08ae31cf958e4671c5af01487f1). The new .NET library lets a C# application start a Linux container image in its own virtual machine on macOS, Linux or Windows. It runs **without Docker or a background daemon**.

Zero gives developers a way to ship C# code to devices where installing .NET would be impractical. The new library keeps .NET on the host and gives applications a way to run Linux tools, builds and tests on demand.

## How Zero C# builds standalone programs

Developers still use the [.NET SDK to build a project](https://onurgumus.github.io/zero-csharp/get-started/install-with-dotnet.html). Zero supplies its own core library, [zerocore](https://github.com/OnurGumus/zero-csharp/tree/master/zerocore), which defines familiar types such as strings and integers and handles operations such as allocating objects and checking casts.

The same toolchain can produce native executables for Linux, Windows and macOS, [firmware for a Raspberry Pi Pico 2](https://github.com/OnurGumus/zero-csharp#targets) or a WebAssembly module for a browser.

> **Note** — [**.NET Native AOT**](https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/) also produces an executable that runs without a separate .NET installation. It bundles a runtime that includes a garbage collector. Zero leaves both out.

That difference matters for a server that handles thousands of requests. By default, objects that Zero allocates on the heap stay there until the process exits. Even after a server sends a response, the memory it used to assemble that response can remain occupied.

Developers can open a [**temporary scope**](https://onurgumus.github.io/zero-csharp/memory/temporary/temporary-scopes.html) for each request. When the scope closes, Zero frees that memory in one go. The SDK can flag code that tries to keep using those objects afterwards.

For teams considering a move, the project’s [compatibility checker](https://onurgumus.github.io/zero-csharp/from-dotnet/check-compatibility.html) can scan an existing C# or F# project. It points to the lines that will fail to compile and flags code that may behave differently.

## What fits in 1,579 bytes of WebAssembly?

In [**Beacon**](https://onurgumus.github.io/zero-csharp/beacon/), the player navigates a maze to reach an amber gate. The [C# code](https://github.com/OnurGumus/zero-csharp/blob/master/web/Beacon/Beacon.cs) generates the maze, checks for collisions and draws every pixel of the 640 × 480 view.

![In Beacon, each interior room opens north or west, guaranteeing a path from the amber gate back to the start.](/news/assets/zero-csharp-wasm-maze-microvm-dotnet/beacon-maze.svg)

The game uses a [custom build step](https://onurgumus.github.io/zero-csharp/platforms/web/build-for-webassembly.html#a-canvas-game-under-2-kb-of-webassembly) that skips startup code and removes unused functions. That brings the WebAssembly module down to **1,579 bytes**. Another 1,020 bytes of [JavaScript](https://github.com/OnurGumus/zero-csharp/blob/master/web/Beacon/wwwroot/game.js) handle input and display the frames. The HTML adds 732 bytes, bringing the complete game to **3,331 bytes uncompressed**.

## How C# apps can run OCI images without Docker

[**MicroVM.NET 1.0.0**](https://www.nuget.org/packages/MicroVM.NET/1.0.0) is available on NuGet for **.NET 10**. It can pull images from public or private registries, including Docker Hub, or load a local image archive.

An **Open Container Initiative (OCI) image** packages an application, its filesystem and instructions for starting it. A Linux image still needs a Linux kernel. The library supplies one for each virtual machine, along with Microsoft’s OpenVMM virtual machine monitor and a small program that starts the application inside the VM.

The host application can run commands, collect their output, forward ports and share folders with the guest. Each VM runs as a [child process of the .NET application](https://github.com/Vake93/MicroVM.NET/blob/main/docs/how-it-works.md#the-big-picture). Disposing of the VM object shuts it down.

That gives developers a different way to use existing images. Tools such as [Kiri](/news/kiri-rust-container-runtime/) implement the Docker Engine API so teams can keep using Docker Compose. With this library, **the C# application manages each VM directly**.

The project’s [integration test example](https://github.com/Vake93/MicroVM.NET/blob/main/samples/redis.cs) uses **Redis**, an in-memory data store. Two tests can start separate Redis instances from the same cached image and write to the same key without affecting each other. Each test gets a fresh database.

## Which hosts does the first release support?

The [supported configurations](https://github.com/Vake93/MicroVM.NET#requirements) include **macOS 13 or later** on Apple silicon, **Windows 11** on x64 with Windows Hypervisor Platform and **Linux** on x64 or Arm64 with KVM. Linux hosts also need glibc 2.34 or later and OpenSSL 3. On all three platforms, the image must match the host’s processor architecture.

OpenVMM runs with the permissions of the user who launched the application, so the project is intended for **trusted workloads** such as a team’s own builds and tests.

Developers can check a workstation or build server before downloading an image. The library’s `LinuxVm.GetCapabilities()` method reports whether the host can start a VM and, if it can’t, explains why.
