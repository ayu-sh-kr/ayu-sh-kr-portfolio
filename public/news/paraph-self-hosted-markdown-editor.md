# Paraph brings tracked changes to self-hosted Markdown editing

Paraph, an open-source Markdown editor by Karan Sharma, brings real-time collaboration and document review into a single self-hosted application. [Introduced on Hacker News on 22 December](https://news.ycombinator.com/item?id=51010129), it lets teams write together, propose revisions and approve a specific version of a document. AI agents can also review a document and propose changes without receiving permission to modify the accepted text.

## How tracked changes work in Markdown

Paraph offers a rich-text editor and a Markdown source editor. They share the same document through [Loro](https://github.com/mr-karan/paraph/blob/v0.3.4/docs/architecture.md), a library that uses conflict-free replicated data types (CRDTs) to merge concurrent edits. A shared Rust core runs natively on the server and as WebAssembly in the browser.

The source editor displays a Markdown representation of the document rather than maintaining a separate text file. When a writer edits that representation, Paraph compares the old and new content block by block. It updates the affected parts of the underlying document, preserving comments and pending suggestions on untouched blocks.

A reviewer can mark a sentence for deletion or propose its replacement without removing the original. Comments attach to stable positions in the document, so they can stay with the text as surrounding paragraphs change. Editors accept or reject each suggestion, and the server checks that the revision being reviewed has not changed.

A nominated reviewer's approval covers the **entire document**, rather than an individual suggestion. Paraph records the approved content and a hash identifying that version. If the document changes before the approval is submitted, the server refuses to approve the stale version. When an approved document changes, Paraph can mark the approval as outdated and show a diff against the approved version.

## Giving AI agents permission to suggest

The built-in Model Context Protocol (MCP) server gives compatible clients tools to read documents, propose revisions and comment. A token limited to **Suggest** cannot make direct edits, accept suggestions or approve a document, even if its owner has those permissions. Access can also be restricted to a single document or team.

Consider an agent reviewing an API design:

- `doc_read` retrieves the document, including its current version identifier.
- `doc_patch_section` in suggest mode proposes revised text for one section, such as the error-handling policy.
- `comment_create` attaches the reasoning to the returned suggestion ID, ready for the author to review.

The agent sends ordinary Markdown. Paraph calculates the tracked changes itself against the accepted content, checks the proposed update and saves it with the agent's token identity. If the agent supplies `expectedFrontiersHash` from the earlier read, the server rejects its proposal when the document has changed in the meantime.

These restrictions are applied by the server, not just the editor's interface. The [MCP documentation](https://github.com/mr-karan/paraph/blob/v0.3.4/docs/mcp-agents.md) describes how separate clients can use different tokens to draft, review and discuss the same document. The agents run in those clients; Paraph provides the shared review workflow.

## Exporting Markdown and running your own server

Teams maintaining an [agent-readable Markdown knowledge base](/blog/open-knowledge-format-okf-vs-rag/) can export the accepted text as Markdown or use **CriticMarkup** to include pending revisions and comments.

The AGPL-3.0 project packages its web app and API into one Rust executable. The provided SQLite Compose setup uses one container and a persistent volume; the PostgreSQL setup separates the database from attachment storage. Release binaries are also available for Linux and Apple silicon Macs. Both database options use one stateful Paraph server, because active editing rooms live in its memory. PostgreSQL does not distribute those rooms across instances.

The v0.3.4 release on 23 December fixes a bug that made your own avatar disappear after idling, following v0.3.3's fix for other collaborators. The [live demo](https://demo.paraph.page) includes an RFC with pending suggestions, and the [self-hosting guide](https://github.com/mr-karan/paraph/blob/v0.3.4/docs/self-hosting.md) covers deployment, authentication and backups.
