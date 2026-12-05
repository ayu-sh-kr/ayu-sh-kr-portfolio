# TypeScript 7.1 RC: New import syntax for Wasm and assets

The same stylesheet can be a map of class names in a bundler or a stylesheet object in the browser. The difference is how it’s imported. [TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/) can now use that distinction when checking your types. It also understands a new form of import that lets you load a WebAssembly module and decide when to run it.

## `import source` gives you a compiled Wasm module

A normal WebAssembly import in [supported versions of Node.js](https://nodejs.org/api/esm.html#wasm-modules) gives you exports from an instantiated module. With a **source-phase import**, you get the compiled `WebAssembly.Module` first. You can instantiate it when you need it, supply its dependencies, or use the same compiled module to create separate instances.

```ts
import source renderer from "./renderer.wasm";

const instance = await WebAssembly.instantiate(renderer);
```

This example assumes the Wasm module has no dependencies to supply. The static import loads the module up front. If the renderer is optional, use `await import.source("./renderer.wasm")` inside the code that needs it. That defers loading as well as letting you control instantiation. The same distinction matters when adding a Wasm feature to a [browser-based app](/news/browser-compute-tabernetes-llm-os/): loading the compiled code and starting an instance are two separate decisions.

## `with { type: ... }` can now shape the TypeScript type

Import attributes already existed at the call site. The [7.1 change](https://github.com/microsoft/TypeScript/pull/63931) lets a declaration file describe how an attribute changes what the import returns. For a browser that supports CSS module scripts, you can tell TypeScript that `type: "css"` gives you a **`CSSStyleSheet`**:

```ts
// assets.d.ts
declare module "*.css" with { type: "css" } {
  const stylesheet: CSSStyleSheet;
  export default stylesheet;
}
```

```ts
// app.ts
import theme from "./theme.css" with { type: "css" };

document.adoptedStyleSheets = [...document.adoptedStyleSheets, theme];
```

The declaration matches imports with that attribute. A plain `import "./theme.css"` can still have a different meaning in a bundler, and a declaration for `type: "text"` can describe an import that returns a string.

> **Note:** A declaration tells TypeScript what type to expect. The runtime or bundler still has to support the import, and a matching wildcard declaration doesn’t verify that the file exists.

For assets, the import can now tell the type checker whether to expect a stylesheet or text. For Wasm, it can tell a supporting runtime to hand you the compiled module and leave instantiation to your code.
