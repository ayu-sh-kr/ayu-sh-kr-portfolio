# Reverse Engineer Anything (REA) and Rust app clones: where the line sits

The first thing a designer wants from a Photoshop alternative may be as simple as opening yesterday’s file and picking up where they left off. ArtCraft is testing that idea with **PhotoCraft**, its Rust photo editor, and has taken a similar approach to Office tools.

[Reverse Engineer Anything (REA)](https://github.com/morluto/rea) looks at the other side of the problem: how an agent learns what an application does when the source isn’t available. ArtCraft’s editors are a separate effort. Together, the projects show the difference between understanding familiar behavior and building an app that people can use in its place.

## REA gives coding agents a path into software they cannot read

A coding agent usually starts with readable source files. A commercial desktop app often arrives as a **binary**: a compiled program that a computer can run, with the original source left out. Reverse engineering examines that program, its resources and its behavior to work out what it does.

[REA](https://github.com/morluto/rea) connects this investigation to a coding agent through **MCP**, an interface for calling external tools. Its documentation covers native binaries, JavaScript and Electron applications, .NET assemblies, Android packages and websites. The target determines which analyzer is needed.

Consider a developer who wants to understand how a desktop app handles a search shortcut. The agent can ask REA to inspect the application, trace relevant code or events, and return findings with evidence and limitations. The agent then uses that information to explain the behavior or implement a similar feature in a separate project.

![Exploded application cutaway reveals the editor interface, packaged resources and compiled routines, with a probe magnifying instructions and call references.](/news/assets/rea-rust-app-clones-ai-reverse-engineering/rea-investigation.svg)

The result is evidence for the next question: which function handles the shortcut, what it calls, and what remains uncertain. REA’s documentation says it does not recover the original source code or automatically clone an application. The coding agent still has to interpret the findings, write an implementation and test its behavior.

## Ghidra, Hopper and IDA supply the binary analysis

The [REA 7.0.0 package](https://www.npmjs.com/package/rea-agents/v/7.0.0) lists **Ghidra, Hopper, IDA and Kuna** as options for examining native programs. These tools inspect machine instructions, find strings and functions, and show relationships between parts of a program. A decompiler can also produce pseudocode—a readable approximation of what the compiled instructions do.

[Ghidra](https://github.com/NationalSecurityAgency/ghidra) is the open-source framework developed by the NSA, which explains the NSA reference accompanying REA. Hopper and IDA are other established analysis tools. REA connects these capabilities to an agent’s investigation; supported formats, installation requirements and available features vary by provider.

Pseudocode is useful, but compilation can remove names and reorganize logic. A readable reconstruction therefore needs checking against the actual program. The change REA pursues is making this specialist workflow easier for an agent to navigate through focused questions and follow-up inspection.

## Why the same investigation interests defenders and competitors

Reverse engineering is not inherently a shortcut to copying. Security researchers use it to understand suspicious software, inspect how a file format is handled, or investigate a vulnerability. Developers may study compatibility, interoperability, or how a public-facing feature behaves when no source code is available.

The same capability can also lower the cost of imitation. An agent that can map menus, file formats, and behavior may help someone reproduce a familiar workflow without access to the vendor’s source. That does not establish that any particular project copied code, nor does a similar interface alone settle whether a legal boundary was crossed. The method, materials used, jurisdiction, and resulting implementation all matter.

That search-shortcut example shows both possibilities. A maintainer might investigate unexpected behavior; a competitor might use the findings to design a similar feature. REA makes the investigation more accessible, while the purpose and implementation determine what follows.

> Reverse engineering can reveal behavior; it does not by itself prove that protected code was copied.

## ArtCraft shows what a new implementation can offer

ArtCraft takes on the next step: building an application around familiar workflows. Its [PhotoCraft project](https://github.com/storytold/photocraft) is presented as an open-source, clean-room reimplementation of Adobe Photoshop, written in Rust. Its project page describes layers, masks, adjustment layers, vector shapes, brushes, PSD support and a command system that can be driven from the interface, command line or an MCP server. The repository labels the application **early alpha** and names gaps including generative features, missing tools, typography depth and plugin compatibility.

In its own tests, PhotoCraft reports that **307 of 309 PSD files** from the psd-tools collection looked the same after opening and saving them. For a designer handing a file back to a colleague, appearance is only half the handoff. The layers, text and masks also need to remain editable. The project’s early-alpha label makes a copy of a real file a better starting point than the original.

The wider ArtCraft collection targets several Adobe workflows, including vector design, video editing, effects, desktop publishing, photo cataloguing and PDF work. The practical appeal is easy to understand: open-source software can be inspected, modified and used without the same subscription commitment. Rust can also support native desktop delivery and shared code across platforms. Those advantages still need to be judged against feature completeness, compatibility and support.

## What a clean-room implementation needs to establish

“Clean-room” usually describes an effort to build an independent implementation from permitted observations or public specifications, rather than copying the original source. That is how PhotoCraft describes its approach. The distinction is in what the team used to write the new implementation.

![Two exploded editing applications show similar visible results above different internal implementations, alongside public file specifications and compatibility samples.](/news/assets/rea-rust-app-clones-ai-reverse-engineering/clean-room-boundary.svg)

Compatibility work reproduces visible behavior, such as a file format or keyboard shortcut. Assessing the implementation also means examining its source materials, branding, interface elements and distribution. Writing new code addresses only part of that question.

There’s room for useful alternatives: opening an existing file format can make it easier to switch tools or work locally. The concern changes when an app carries over someone else’s protected work or leaves users unsure who made it. Similar behavior on screen tells only part of that story.

## The projects have now reached Microsoft Office, too

The trend has moved beyond creative tools. In October, ArtCraft added WordCraft, GridCraft and DeckCraft, projects modeled on Microsoft Word, Excel and PowerPoint. Their repositories describe Rust implementations and support for common Office formats, while reporting around the releases notes that they remain early-stage software.

That makes the question more concrete for everyday users. Opening a DOCX, XLSX or PPTX file is only the start: layout fidelity, formulas, macros, collaboration, accessibility and complex documents determine whether a substitute can be trusted. For now, these projects are better understood as experiments in how quickly a small team, aided by coding agents, can assemble a familiar software surface.

For someone returning to yesterday’s PSD, the test is what survives the trip: can you reopen the file, make a change and hand it back without losing anything your colleague needs? Cheaper access matters when the tools can preserve that workflow.

Sources: [REA on GitHub](https://github.com/morluto/rea), [PhotoCraft on GitHub](https://github.com/storytold/photocraft), [ArtCraft projects](https://github.com/storytold), [The Register on the Microsoft Office projects](https://www.theregister.com/software/2026/10/08/rust-upstart-reveals-reimplementation-of-microsoft-office-with-claude-on-coding-duty/), and [TechRadar’s PhotoCraft test](https://www.techradar.com/pro/one-dev-is-recreating-7-adobe-apps-in-rust-for-free-so-i-tested-it-out).
