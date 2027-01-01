# Jolt 0.1.0 ports IntelliJ’s editing workflow to Rust and GPUI

[Jolt 0.1.0](https://github.com/jolteditor/jolt/releases/tag/v0.1.0) is the first release of an independent, open-source code editor built in Rust. In his [1 January introduction](https://news.ycombinator.com/item?id=51146650), developer Chandler Newman says he wants to retain the layout and editing habits of JetBrains IDEs while moving the interface away from the JVM. Jolt uses GPUI, the GPU-rendered UI framework behind Zed, and targets macOS, Windows and Linux.

The project is a partial port of the open-source IntelliJ Platform. It recreates its tool windows, action system, shortcuts, editor tabs and Git workflow rather than running IntelliJ itself.

## IntelliJ's interface, a different code engine

The [architecture for the release](https://github.com/jolteditor/jolt/blob/v0.1.0/docs/architecture.md) explains what Jolt carries over. It reads original theme files, icons, keymaps and action definitions, and ports selected behaviour from IntelliJ's Swing-based implementation. Its own text editor uses a rope-backed document and prepares only visible lines for drawing through a fork of GPUI.

**Language intelligence is where the two editors diverge.** Jolt uses Tree-sitter for incremental syntax parsing and language servers for completion, diagnostics, navigation and refactoring. IntelliJ's own [Program Structure Interface](https://plugins.jetbrains.com/docs/intellij/psi.html), indexes and language plugins were left out of the port.

> **PSI and LSP:** PSI is IntelliJ's model of a program's syntactic and semantic structure. The Language Server Protocol gives an editor a standard way to request code intelligence from a separate language server.

The [0.1.0 language matrix](https://github.com/jolteditor/jolt/blob/v0.1.0/docs/features.md#languages) illustrates the practical difference. A Rust project can use rust-analyzer for navigation and rename operations, although some diagnostics depend on saving the file. Go has gopls and Python has ty and Ruff. Java receives syntax highlighting and templates but no configured language server in this release; Kotlin is not yet supported even for highlighting.

Jolt will feel familiar to a JetBrains user without offering the same Java and Kotlin project model, inspections or refactoring tools.

## A local editor for a remote project

The editor also separates its interface from the processes operating on a project. Its [remote development architecture](https://github.com/jolteditor/jolt/blob/v0.1.0/docs/remote.md) describes a Linux worker that can be reached over SSH. Files, Git operations, search, language servers and terminals run where the project lives; editor rendering, typing, selection and syntax highlighting stay on the local machine.

Local projects use the same worker protocol. Protobuf messages carry worker state and stream responses such as terminal output. The worker owns the files rather than maintaining a full synchronised copy on the client. That matters when a project is large or its development tools are already configured on another machine.

Jolt shares a rendering lineage with [Zed and other apps built on GPUI](/news/rust-native-apps-discord-gpui-rune/). Its porting work is largely above that renderer: matching familiar interactions while replacing parts of the editor infrastructure.

The [Apache-2.0 project](https://github.com/jolteditor/jolt/tree/v0.1.0) offers the first release for developers to explore. Its marked unported actions and detailed feature matrix make the remaining work visible. For a Rust or Go developer who prefers IntelliJ's interface, the interesting question is how much of that everyday workflow already transfers.
