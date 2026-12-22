# Nginr 0.1.1 adds an HTTP fast path to its Rust reverse proxy

Nginr 0.1.1 gives two common web server jobs a shorter path through the code. The Rust server can now serve static files and forward requests to an application using its own **HTTP/1.1 and HTTP/2 engines**.

The distinction comes down to what a site asks the server to do. A plain `reverse_proxy` rule qualifies for the fast path. When a request needs more processing, Nginr hands it to the full request pipeline **on the same connection**. The client can keep talking to the server without reconnecting.

## What stays on one core

Nginr pins one worker to each CPU core. A connection stays on the core that receives its packets, and that worker has its own sockets, caches and pool of connections to backend servers. When the worker needs an open connection to the application, it can look in its own pool without competing with every other worker for access.

There’s a separate decision about which backend should get the request. Nginr supports several ways to choose, including the **power of two choices**. [Zoxy uses that policy by default](/news/zoxy-zig-reverse-proxy/). It samples two servers and sends the request to the one with fewer requests in flight.

## How much faster was the proxy?

In the [maintainer’s benchmarks](https://github.com/svviitzerland/nginr/tree/v0.1.1#benchmarks) on a four-vCPU AWS Graviton3 server, Nginr handled about **26% more proxy requests per second** than nginx 1.31. Both forwarded traffic to the same backend. The figures are medians of three runs.

| Workload | Nginr 0.1.1 | nginx 1.31 |
| :--- | :--- | :--- |
| Reverse proxy | 309,000 req/s | 245,000 req/s |
| 1 KB static file | 732,000 req/s | 399,000 req/s |

The bigger jump for proxy users was between Nginr releases. Version 0.1.0 handled **178,000 requests per second** on the same machine. The new version reached 309,000 with both the worker changes and the fast path in place.

Nginr also lets operators isolate the effect of the fast path on their own routes. Set `fast_lane off` and replay the same traffic against 0.1.1. That keeps the new worker model in place while sending every request through the full pipeline.
