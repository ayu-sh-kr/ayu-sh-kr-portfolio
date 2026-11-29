---
name: code-format
description: Apply when writing or reviewing frontend code to clarify component flow, visual grouping, local names, documentation, and async failure handling.
---

# Code format

- Make a handler readable in interaction order. Keep the input, derived state, and resulting update easy to follow. Use one blank line when the purpose changes, for example between reading a selection and applying it. Keep closely related props and markup together.
- Introduce a `const` when it names a UI decision, a transformed payload, a reused value, or the result of an awaited operation. A name such as `selectedTimezone` clarifies what goes into an event. An obvious property read used once can stay inline.
- Follow the project’s formatter and wrap expressions where the branches or arguments can be read together. If a render expression requires several conditions or nested calls to decipher, name the decision near its use.
- Use TSDoc for the contract another component relies on, such as event detail, timing, or state ownership. Prefer a short comment about a non-obvious constraint over a description of a self-explanatory assignment.
- Use the existing promise or async error boundary when an actual failure changes what the user sees or can retry. Keep the handler around the operation it can recover from. Preserve unexpected rejections for the owning caller.

For the final pass, trace one interaction from its handler to the visible result and check that names, spacing, and docs explain the same flow.
