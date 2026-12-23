# Paraph brings tracked changes to self-hosted Markdown editing

Paraph, an open-source Markdown editor by Karan Sharma, brings real-time collaboration and document review into a single self-hosted application. [Introduced on Hacker News on 22 December](https://news.ycombinator.com/item?id=51010129), it lets teams write together, propose revisions and approve a specific version of a document. AI agents can take part in the same review without having permission to overwrite accepted text.

## How tracked changes work in Markdown

Paraph offers both a rich-text editor and a Markdown source editor. They share one document built on the [Loro CRDT](https://github.com/mr-karan/paraph/blob/main/docs/architecture.md), a data structure that reconciles concurrent edits. A shared Rust core runs natively on the server and as WebAssembly in the browser.

The source editor displays a Markdown representation of the document rather than maintaining a separate text file. When a writer edits that representation, Paraph compares the old and new content block by block. It updates the affected parts of the underlying document, preserving comments and pending suggestions on untouched blocks.

A reviewer can mark a sentence for deletion or propose its replacement without removing the original. Comments attach to stable positions in the document, so they can stay with the text as surrounding paragraphs change. Someone with editing permission accepts or rejects each suggestion.

An approval covers the **entire document**, rather than one proposed edit. Paraph records the approved content and a hash identifying the document state. If it changes between opening the review and submitting the approval, the server refuses that decision. When someone edits an already approved document, Paraph can show which changes made the approval outdated.

## Giving AI agents permission to suggest

The built-in MCP server exposes tools to read documents, suggest revisions and comment. A token with the **Suggest** role ceiling cannot make direct edits, accept suggestions or approve a document, even if its owner has those permissions. Access can be restricted to a single document or team.

Consider an agent reviewing an API design:

- `doc_read` retrieves the document and its version identifier.
- `doc_patch_section` proposes revised text for a section, such as the error-handling policy.
- `comment_create` attaches the reasoning to the returned suggestion ID, ready for the author to review.

The agent sends ordinary Markdown. Paraph calculates the tracked changes itself against the accepted content, checks the proposed update and saves it with the agent's token identity. Passing `expectedFrontiersHash` from the earlier read also lets the agent detect intervening edits before proposing a change.

These restrictions are applied by the server, not just the editor's interface. The [MCP documentation](https://github.com/mr-karan/paraph/blob/main/docs/mcp-agents.md) describes how separate clients can use different tokens to draft, review and discuss the same document. Paraph leaves agent execution to those clients.

## From document review to deployment

Teams maintaining an [agent-readable Markdown knowledge base](/blog/open-knowledge-format-okf-vs-rag/) can export the accepted text as Markdown or use **CriticMarkup** to include pending revisions and comments.

The AGPL-3.0 project packages its web app and API into one Rust executable. The provided SQLite Compose setup uses one container and a persistent volume; the PostgreSQL setup separates the database from attachment storage. Release binaries are also available for Linux and Apple silicon Macs. Both currently use a single stateful Paraph process; choosing PostgreSQL does not make the collaborative editing rooms horizontally scalable.

Paraph's v0.3.4 release on 23 December fixes an idle-presence bug affecting your own avatar, following v0.3.3's fix for other collaborators. The [live demo](https://demo.paraph.page) includes an RFC with pending revisions, and the [self-hosting guide](https://github.com/mr-karan/paraph/blob/main/docs/self-hosting.md) covers deployment, authentication and backups.
