# Paraph brings tracked changes to self-hosted Markdown editing

Paraph, an open-source Markdown editor by Karan Sharma, brings real-time collaboration and document review into a single self-hosted application. [Introduced on Hacker News on 22 December](https://news.ycombinator.com/item?id=51010129), it lets teams write together, propose revisions and approve a specific version of a document. AI agents can participate in the same review without being given permission to overwrite accepted text.

Today's **v0.3.4** release fixes a presence issue that made your own avatar disappear from the editor header after 30 seconds of inactivity. The preceding v0.3.3 fixed it for other collaborators.

## How tracked changes work in Markdown

Paraph offers both a rich-text editor and a Markdown source editor. They share one document built on the [Loro CRDT](https://github.com/mr-karan/paraph/blob/main/docs/architecture.md), a data structure that reconciles concurrent edits. A Rust core runs on the server and in the browser through WebAssembly. Switching views keeps pending suggestions and comments attached to the document.

A reviewer can mark a sentence for deletion or propose its replacement without removing the original. Someone with editing permission accepts or rejects that particular suggestion. A document approval goes further: it records the version the reviewer saw. When later edits change the approved content, Paraph can mark the approval as outdated and show the difference.

## Giving AI agents permission to suggest

The built-in MCP server exposes tools to read documents, suggest revisions and comment. A token with the **Suggest** role ceiling cannot make direct edits, accept suggestions or approve a document. Its access can also be restricted to a single document or team.

For example, an agent reviewing an API design can call `doc_patch_section` to propose a change to the error-handling section. Paraph computes the tracked changes on the server, associates them with the agent's named token and leaves the decision to an editor. The [MCP documentation](https://github.com/mr-karan/paraph/blob/main/docs/mcp-agents.md) also describes a version hash that lets a client guard against proposing changes to a document it read before someone else edited it.

Teams maintaining an [agent-readable Markdown knowledge base](/blog/open-knowledge-format-okf-vs-rag/) could review proposed additions before exporting the accepted Markdown.

Paraph ships as a Rust executable with the web app embedded, backed by SQLite or PostgreSQL. The AGPL-3.0 project currently runs as a single stateful server, with release binaries for Linux and Apple silicon Macs. For teams evaluating the review workflow, the project's [live demo](https://demo.paraph.page) includes an RFC with pending suggestions that can be reviewed in either editing view.
