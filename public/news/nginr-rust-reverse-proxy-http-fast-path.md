# Nginr 0.1.1 brings per-core workers to its Rust reverse proxy

Nginr 0.1.1 adds a fast path for static files and simple reverse proxy routes. In the maintainer’s tests, the Rust web server went from **178,000 to 309,000 proxy requests per second** on the same four-vCPU machine.

Two changes shipped together. Nginr now handles common requests with its own HTTP/1.1 and HTTP/2 engines, and it keeps each connection on one CPU core.

## Which requests take the fast path?

A site that forwards traffic to an application with a plain `reverse_proxy` rule qualifies. So does a site that serves static files. If a request needs the full processing pipeline, Nginr switches over **on the same connection**. The client doesn’t have to reconnect.

Each CPU core runs a worker with its own sockets, caches and pool of connections to backend servers. When a worker needs a connection to the application, it can reuse one from its own pool without coordinating with other cores.

For applications with several backends, Nginr supports a routing policy called the **power of two choices**. It’s the [default policy in Zoxy, a Zig reverse proxy](/news/zoxy-zig-reverse-proxy/). Zoxy samples two servers and picks the one with fewer requests in flight, so a slow server gets less new work as requests pile up.

## Nginr vs nginx on four vCPUs

The [maintainer compared Nginr with nginx 1.31](https://github.com/svviitzerland/nginr/tree/v0.1.1#benchmarks) on an AWS Graviton3 server. Both served the same files and forwarded requests to the same backend. The table shows median requests per second across three runs.

| Workload | Nginr 0.1.1 | nginx 1.31 |
| :--- | :--- | :--- |
| Reverse proxy | 309,000 | 245,000 |
| 1 KB static file | 732,000 | 399,000 |

Nginr handled **26% more requests per second** in the proxy test. The gap widened to 83% when the servers could return a small file directly.

To see how much of the gain comes from the fast path alone, operators can replay the same traffic with `fast_lane off` in 0.1.1. That keeps the per-core workers in place and sends every request through the full pipeline.
