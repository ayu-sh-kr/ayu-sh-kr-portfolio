# HRT open-sources Chronon, a profiler for live Python and native code

Hudson River Trading (HRT) open-sourced **Chronon** on 22 December, a sampling profiler written in Rust that can attach to a running Python program without restarting it or modifying its code. Its hybrid profiling mode combines Python functions with the C, C++ and Rust functions they call, revealing where execution goes after it crosses into a compiled extension.

Chronon grew out of HRT's need to inspect long-running research jobs, processes with hundreds of children and heavily optimised binaries. In the [release announcement](https://www.hudsonrivertrading.com/hrtbeat/announcing-chronon/), engineer Pablo Galindo Salgado says the firm has used the profiler in production for just over a year, including across its research cluster.

## Looking inside Python without restarting it

A sampling profiler periodically takes a snapshot of a program's active call stacks. Unlike an instrumented function timer, it estimates where time is spent by observing the program repeatedly. Chronon runs in a separate process and uses operating-system facilities such as `process_vm_readv` on Linux to read the target's memory.

From CPython 3.13, the interpreter exposes debug offsets that describe where its internal data lives. Chronon uses these to reconstruct the chain of Python function calls without having to assume the memory layout of a particular Python build.

Reading each linked frame individually would require a system call every time. Chronon reduces these calls by copying whole stack chunks into its own memory. Where vectored remote reads are available, it can also batch reads from the previous snapshot, validate the pointers and fall back to a fresh walk when necessary. With Python 3.15, cooperative frame markers also let it reuse the unchanged portion of the stack. The [sampling internals](https://hudson-trading.github.io/chronon/internals/profiling-fast/) explain how these caches reduce the cost of frequent samples.

## Reconstructing a hybrid call stack

A Python-only profile might identify a slow call to NumPy or Polars without showing which computation inside the library consumed the time. Chronon's `--native` mode captures both the Python frame chain and the machine-level call stack. Its default Python-only mode leaves target threads running, with reads retried or incomplete frames omitted when the stack changes during capture. Native capture briefly suspends the sampled thread to copy its registers and stack memory.

![Exploded view of Python frames and a native stack snapshot flowing to an external sampler, which reconstructs a single interleaved call stack.](/news/assets/chronon-live-python-native-profiler/hybrid-stack-teardown.svg)

*From separate snapshots to one call stack.* The grooved and gridded plates represent Python frames and native frames, respectively. Chronon resumes the thread before doing the expensive work of unwinding native calls and resolving their addresses to function names.

The challenging case is a native extension that calls back into Python. Simply appending the Python frames to the native ones would misrepresent the order of execution. Chronon matches the address of each interpreter entry frame against the native stack-pointer intervals to find where those Python calls belong. It rejects hybrid samples whose frame chains cannot be matched reliably.

On Linux, symbol resolution also benefits from LLVM's compact **GSYM** format. Chronon can load existing GSYM files or optionally generate them from DWARF debugging information in the background, reducing the cost of loading and indexing large debug files.

## Profiling a process tree in production

Chronon can follow child processes as they appear with `--subprocesses`. Each attached process has a separate sampler. With a compatible output such as the binary format, `--merge` combines their recordings and retains process identity. This is useful for worker pools and parallel data-processing jobs, where profiling only the parent could miss the work entirely.

![Independent samplers capture three running processes, collect their attributed samples, and fan out the same recording into a local file and remote profile windows.](/news/assets/chronon-live-python-native-profiler/continuous-profiling.svg)

*One capture, two destinations.* Chronon can export periodic pprof windows to **Grafana Pyroscope** while also writing a local profile, without taking two sets of samples. The remote view supports continuous analysis, while a binary recording can be replayed later into a flamegraph or Speedscope file.

Unlike [request traces](/news/openspans-ai-agent-traces/), profiles describe sampled execution stacks. On supported Linux targets, Chronon can associate Pyroscope samples with OpenTelemetry trace and span IDs when the application publishes the required shared context.

## Attaching to an existing process

The MIT-licensed profiler supports Linux and macOS with upstream CPython 3.13–3.15. It also supports a patched CPython 3.12 and native executables without Python. The package is available on PyPI and crates.io. For a 30-second hybrid capture of a running process:

```bash
uv tool install chronon-profiler
chronon run --pid 12345 --native --duration 30 -o profile.svg
```

Replace `12345` with the process ID; the resulting interactive flamegraph can be opened in a browser. The operating system must permit remote inspection of that process. `chronon dump` can take a single stack snapshot instead, and can also examine supported core dumps.

Tools such as [py-spy](https://github.com/benfred/py-spy) already provide external sampling, including native extensions on supported platforms. Chronon's contribution is the way it brings hybrid stack reconstruction, process-tree capture and continuous profiling together for the long-lived, native-heavy workloads that drove its development at HRT.

## Sources

- [Chronon source code and installation](https://github.com/hudson-trading/chronon)
- [Symbolisation and GSYM](https://hudson-trading.github.io/chronon/internals/modules-and-symbols/)
- [Native stack unwinding and thread suspension](https://hudson-trading.github.io/chronon/internals/native-unwinding/)
- [Hybrid stack merging](https://hudson-trading.github.io/chronon/internals/hybrid-merging/)
- [Continuous profiling with Pyroscope](https://hudson-trading.github.io/chronon/guide/how-to/#how-to-send-profiles-to-pyroscope)
