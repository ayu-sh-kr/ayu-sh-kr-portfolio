# SGX gives coding agents project memory that lives in Git

A login function tries once to save a session. Why doesn’t it retry if the write fails? In the sample project used to test **SGX**, an earlier retry created two sessions for one login. A coding agent asked to make login more reliable may see a missing retry and put it back.

SGX gives teams a way to record that history in Git and bring it into Claude Code or Codex when the agent works on the relevant code.

## How a note reaches the agent

SGX stores each decision as a Markdown file in `.sgx/notes/`. The team can link a note to a whole file or to a particular function or class. SGX uses Tree-sitter to identify those definitions and builds a local SQLite index. For a note linked to a function, it also records a fingerprint of the function body. When the implementation changes, a reviewer can see which notes may need another look.

Hooks let SGX respond when the agent receives a prompt or uses a tool. It can add a matching note to the prompt or bring it up when the agent works on the file. Agents can propose new notes, and people decide which ones to keep. During review, the local dashboard also shows which tests the agent ran after its last edit, using the session transcript.

## What happened in the login test

On December 5, the maintainer gave Codex the same retry task three times with SGX enabled and three times without it. Codex read the decision in all three runs without SGX and still added the retry each time. With SGX, it added the retry once. In a separate batch of tasks, both Claude Code and Codex used fewer input tokens to answer questions about the code with SGX enabled. Renaming a symbol used more tokens with SGX enabled. For that task, SGX included the places the old name appeared.

[Code search can find the login function](/news/jevgrep-jev-agent-code-search/). The SGX note gives the next person or agent who edits it the reason retries belong in the code that calls it. A reviewer can put that decision into a regression test by simulating a failed write and checking that the login function calls the session store only once.

## Sources

- [SGX project documentation](https://sgx.sh/)
- [How SGX stores notes and connects them to Claude Code and Codex](https://github.com/TimMikeladze/sgx#write-down-what-the-code-doesnt-say)
- [The maintainer’s benchmark runs and test setup](https://github.com/TimMikeladze/sgx/blob/main/docs/v2/agents.md)
