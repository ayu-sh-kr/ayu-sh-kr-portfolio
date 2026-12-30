# Zero C# builds a tiny Wasm maze and MicroVM.NET runs Redis without Docker

[Zero C#](https://github.com/OnurGumus/zero-csharp) can compile C# and F# programs that run without the .NET runtime or a garbage collector. On 29 December, Onur Gumus [added Beacon](https://github.com/OnurGumus/zero-csharp/pull/740), a first-person maze you can play in a browser. The entire game comes to **3,331 bytes uncompressed**.

That same day, [MicroVM.NET shipped its first release](https://github.com/Vake93/MicroVM.NET/commit/e3bc26d19525d08ae31cf958e4671c5af01487f1). It keeps .NET on the host and lets a C# application run a Linux container image without installing Docker or starting a Docker daemon.

In Beacon, C# draws every pixel you see. In the second project’s Redis example, a few lines of C# decide how long an entire Linux machine stays up.

## What fits in 1,579 bytes of WebAssembly?

[Open Beacon](https://onurgumus.github.io/zero-csharp/beacon/) and turn with the arrow keys. The white dot on the little map shows which way you’re facing. Turn east and you can see a striped sun over the walls. Both the dot and the sun come from the same **1,579-byte Wasm module**.

One reason the game fits in so little space is how the [C# code](https://github.com/OnurGumus/zero-csharp/blob/master/web/Beacon/Beacon.cs) decides where to put a wall. Beacon lays out 36 rooms on a 13 × 13 grid. The rooms along the top and left edges already have open corridors back to the start. For each of the 25 remaining rooms, a single bit decides whether to open a passage north or west.

![A route from the amber gate in the bottom right follows north and west passages back to the start in the top left.](/news/assets/zero-csharp-wasm-maze-microvm-dotnet/beacon-maze.svg)

Start at the amber gate and follow those openings. You’ll eventually reach one of the two clear corridors, which guarantees a route back to the start. The game can tell whether any tile is a wall from its coordinates and the maze seed alone.

The renderer calls the `Wall` function as it traces a ray through the maze for each column of the screen. Before a move, the game checks the same function at all four corners of a small square around the player. The wall you see, the line on the map and the spot where you stop walking all agree.

[JavaScript](https://github.com/OnurGumus/zero-csharp/blob/master/web/Beacon/wwwroot/game.js) takes another **1,020 bytes**. It reads the controls, calls `render` and copies the pixels onto a canvas. The last **732 bytes** are HTML. Those figures describe the download. A single 640 × 480 frame at four bytes per pixel occupies 1,228,800 bytes in memory.

## Compiling C# without the .NET runtime

You still use the .NET SDK to [build a Zero C# project](https://onurgumus.github.io/zero-csharp/get-started/install-with-dotnet.html). Beacon gets its size down with a [custom linking step](https://onurgumus.github.io/zero-csharp/platforms/web/build-for-webassembly.html#a-canvas-game-under-2-kb-of-webassembly) that skips the usual startup code and strips out unused functions. Open the module and you’ll find just two exports, `render` and `memory`. It imports nothing.

Leaving out the garbage collector changes how you write a loop that allocates memory. By default, Zero keeps ordinary heap allocations until the program exits. In the project’s [C# and F# examples](https://onurgumus.github.io/zero-csharp/memory/temporary/temporary-scopes.html), a function builds a list for each café order and returns the number of dishes. Opening a temporary scope with `Temporary.Open()` lets Zero reclaim the list as soon as the function returns. The caller only needs the count.

## Running Redis from C# without Docker

In [MicroVM.NET 1.0.0](https://www.nuget.org/packages/MicroVM.NET/1.0.0), a similar bit of C# syntax controls the lifetime of a virtual machine. The [Redis sample](https://github.com/Vake93/MicroVM.NET/blob/main/samples/redis.cs) passes `redis:alpine` to `LinuxVm.StartAsync`. It declares the resulting VM with `await using`, so leaving the scope shuts down Linux along with Redis.

An OCI image supplies the files and the command to run. The NuGet package brings the other pieces with it, including a Linux kernel, Microsoft’s OpenVMM and a small guest agent. The library [combines the image layers](https://github.com/Vake93/MicroVM.NET/blob/main/docs/how-it-works.md#from-image-to-disk) into a read-only disk and starts a separate OpenVMM process for each VM. Inside the VM, the agent starts Redis.

Tools such as [Kiri](/news/kiri-rust-container-runtime/) implement the Docker Engine API so you can keep using Docker Compose. Here, the C# test itself decides when to start the VM and which ports to forward.

The sample forwards Redis port 6379 to a free port on the host’s loopback address. Two tests can each use 6379 inside their own VM and connect through different ports on the host.

**The VM can be up before Redis is ready.** `StartAsync` returns once the process has launched. The client retries the connection and sends a ping before it writes the first key.

## Which machines can run the test?

The [supported hosts](https://github.com/Vake93/MicroVM.NET#requirements) are Apple silicon Macs running macOS 13 or later, Linux on x64 or Arm64 with KVM, and Windows 11 x64 with Windows Hypervisor Platform. The library requires .NET 10 and a Linux image matching the host CPU. The project is intended for trusted workloads such as your own integration tests. Each OpenVMM process runs with your user privileges.

Once the sample runs, try it a second time. It increments a Redis counter called `visits`, yet you should see `visits = 1` both times. The library [reuses the cached image](https://github.com/Vake93/MicroVM.NET/blob/main/docs/guide.md#images), but each run gets a fresh database. The first test’s writes disappear with its VM.
