# Lexe 0.1.21 adds Node.js-style startup snapshots on QuickJS

[Lexe 0.1.21](https://github.com/Ray-D-Song/lexe/tree/v0.1.21) lets a JavaScript program save its initial state and load it on the next launch. The project’s test deletes the script that created the snapshot, starts the program twice and finds just **one entry in the build log**.

Lexe is a lightweight JavaScript runtime written in Rust. It implements Node.js APIs on QuickJS, while [Node.js uses V8](/news/temporal-1-0-rust-zoneddatetime/). The December 28 release brings Node’s `startupSnapshot` API to Lexe, along with fixes for directory reads, module loading and HTTP/2.

## What survives a restart?

The [snapshot test](https://github.com/Ray-D-Song/lexe/blob/v0.1.21/tests/unit/diagnostic-cli.test.lexe.ts#L57-L90) starts with a counter at zero. The build script writes to the log and registers three callbacks. The first increments the counter just before Lexe saves it.

Each new process picks up at **one**. A callback runs when Lexe restores the snapshot, bringing the count to two. The program’s main function increments it once more. The counter reads **three on both launches**.

Each process also recovers an object that points to itself and two views into the same buffer. Only the original build wrote to the log.

Lexe creates the file with `--build-snapshot` and loads it with `--snapshot-blob`. Its [snapshot format](https://github.com/Ray-D-Song/lexe/blob/v0.1.21/docs/compatibility.md#nodev8) is specific to Lexe. The file contains executable code, so it needs to come from a trusted source.

A server could use a snapshot to load a precomputed lookup table. It still has to open its listening socket on each launch.

## Which Node.js compatibility gaps did Lexe close?

In the maintainer’s [Linux arm64 audit](https://github.com/Ray-D-Song/lexe/blob/v0.1.21/compat/audit/p2/README.md), Lexe passed **311 of 327** previously failing cases in a group called P2. All 87,572 cases that passed in the previous run passed again.

P2 covers smaller differences from Node.js 24.3.0. Lexe now returns files in the same order as Node.js when reading a directory tree, whether the caller uses a synchronous call, a callback or a promise.

Fourteen of the 16 outstanding cases involve extra properties that Lexe exposes. Another comes down to a single word. A test expects a warning to suggest `node --trace-warnings`. Lexe prints `lexe --trace-warnings`.

The maintainer swapped the names of the executables and ran the test again. **Lexe passed as `node`**, and Node.js failed as `lexe` on the very same line.
