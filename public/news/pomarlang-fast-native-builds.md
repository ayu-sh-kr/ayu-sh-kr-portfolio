# Pomar 0.1 debuts with fast native builds and explicit memory control

The [first public release](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0) of Pomar, a new open-source systems programming language, landed on December 13. In a [launch post on Hacker News](https://news.ycombinator.com/item?id=50891170) the next day, its creator reported that Pomar compiled and linked 50,000 lines of generated code in **about 48 milliseconds** for a native debug build.

Version 0.1.0 ships for Linux, macOS and Windows with a standard library, formatter, test runner and language server for editors.

## Where the 48 milliseconds went

On the project’s [24-core Linux test machine](https://github.com/bbodi/pomarlang/blob/v0.1.0/README.md#speed), parsing and checking the program took 28.5 ms. Generating machine code took 9.6 ms, and the linker spent roughly 10 ms combining the pieces into an executable.

For debug builds, Pomar splits functions across workers that generate native code in parallel with [tinygen](https://github.com/bbodi/tinygen). For release builds, it generates C and lets a C compiler optimize the program. The same code took **about 4.5 seconds** to build with `--release`.

## Does a health check count as a hit?

One of the [example programs](https://github.com/bbodi/pomarlang/blob/v0.1.0/examples/06_http_server.pmr) is an HTTP server that counts requests. Start the counter at zero and send `GET /`, `GET /health`, then `GET /` again.

Here’s the part of the handler that builds the response, with the greeting shortened. **What hit number does the last request return?**

```pomar
if req.path == "/health" {
  return http::Response.text(
    mut allocator, 200, "ok\n"
  )
}

let n = state.hits.add(1) + 1
let body = fmt(
  mut allocator, "hit #${n}\n"
)
return http::Response.text(
  mut allocator, 200, body
)
```

<details>
<summary class="cursor-pointer"><strong>Check your answer</strong></summary>

The last response is **`hit #2`**. The health check returns `ok` before it reaches the counter. The [atomic counter](https://github.com/bbodi/pomarlang/blob/v0.1.0/std/thread.pmr#L144-L145) adds one and returns the previous value, so adding one to the result gives the new count.

Move the increment above the health check and all three requests count. The last response becomes **`hit #3`**.

</details>

## Why even a short reply needs memory

Both responses pass `mut allocator`. In Pomar, the caller has to mark a writable argument at the point of use. Here the HTTP library can draw memory from a pool set aside for the request. Even for `ok`, the library [copies the response body and builds the headers](https://github.com/bbodi/pomarlang/blob/v0.1.0/std/http.pmr#L101-L117). Once the server sends the reply, it [reclaims the pool in one go](https://github.com/bbodi/pomarlang/blob/v0.1.0/std/http.pmr#L1150-L1155).

The server uses `#alloc` when it creates a pool. Drawing from memory it already has requires no such marker. That’s why `fmt` can build a fresh string with just `mut allocator`.

The shared counter works differently. Its [atomic operations](https://github.com/bbodi/pomarlang/blob/v0.1.0/std/thread.pmr#L18-L22) let several threads update it without losing a hit. Pomar allows those operations through a shared reference, which is why `hits.add(1)` has no `mut`.

With Pomar and a C compiler installed, run `pomar run examples/06_http_server.pmr` from the project directory. Send the three requests to `127.0.0.1:8080` in order. The original greeting prints the method, path and hit number together, making it easy to check your prediction.

## Sources

- [Pomar 0.1.0 release and downloads](https://github.com/bbodi/pomarlang/releases/tag/v0.1.0)
- [The creator’s launch post on Hacker News](https://news.ycombinator.com/item?id=50891170)
- [Pomar’s guide to mutation, ownership and memory](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/guide.md)
- [Compiler architecture](https://github.com/bbodi/pomarlang/blob/v0.1.0/doc/architecture.md) and [benchmark generator](https://github.com/bbodi/pomarlang/blob/v0.1.0/bench/gen.py)
