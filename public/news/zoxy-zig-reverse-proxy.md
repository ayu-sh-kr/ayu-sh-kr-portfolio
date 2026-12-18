# Zoxy is a Zig reverse proxy with a fixed memory budget

If an API slows down, its reverse proxy has to hold more requests open while it waits. A burst can fill those connection slots before any of the requests finish. **Zoxy**, an open-source reverse proxy and load balancer written in Zig, reserves that capacity at startup and turns new work away when it runs out.

Version **2.3.1**, released December 15, also changed what happens when a backend closes a reused connection without replying. Zoxy no longer replays a `POST` in that case: the backend may already have processed it. An order can still have been placed even if the caller sees a `502`.

## What happens when the pools fill?

Zoxy sits in front of the backend servers and chooses where to send incoming requests. One thread handles network I/O on each process using Linux’s `io_uring`, which lets it submit and complete I/O without waiting on one socket at a time. Connection slots and buffers come from **fixed pools**. When a pool is full, Zoxy rejects new work rather than growing the pool. The exact response depends on where it runs out of room: an HTTP request can get a `503`, while a new connection can be reset.

Before starting the proxy, `zoxy --check zoxy.json` shows how much memory the configuration reserves and how many file descriptors it needs, without opening a listener. Production use targets **Linux 6.1 or later**; the macOS build is for development.

## What the one-core benchmark measured

In its [December 17 HTTP/1.1 run](https://zoxy.io/bench/), the project gave each proxy one CPU core and ramped traffic over five minutes across 1,000 connections. Every request fetched the same **10 KiB response**.

<div class="benchmark-table">

| Proxy | Max sustained requests/s | Peak container memory |
| :--- | ---: | ---: |
| Zoxy 2.3.1 | 23,000 | 164.9 MiB |
| nginx 1.31 | 16,100 | 63.0 MiB |
| HAProxy 3.4.9 | 15,700 | 90.6 MiB |
| Pingora 0.9 | 10,000 | 59.1 MiB |
| Envoy 1.40.2 | 7,200 | 94.0 MiB |

</div>

Zoxy sustained about **43% more requests per second than nginx** in that run and used about **2.6× the peak container memory**, including kernel overhead such as socket buffers. Reserving memory up front makes the proxy’s own pools predictable. It doesn’t make the container smaller.

## How Zoxy compares with Rustle

[Rustle, the Rust forward proxy covered earlier](/news/rustle-forward-proxy-benchmarks/), keeps each connection on one Tokio worker. Zoxy also keeps I/O under one owner, but it scales by running separate processes and fixes each process’s pool sizes at startup. The two proxies sit on different sides of the request: Rustle relays **outgoing client traffic**, while Zoxy directs **incoming traffic** to the servers behind it. Rustle’s published 1 KB forward-proxy result measures a different workload from Zoxy’s 10 KiB reverse-proxy test.

For an API that gets sudden bursts, the useful next test is to size the pools for its normal traffic, slow an upstream down and see which requests still complete when new ones start getting rejected.

## Sources

- [Zoxy 2.3.1 release notes](https://github.com/zoxy-io/zoxy/releases/tag/v2.3.1)
- [Zoxy architecture and scaling model](https://zoxy.io/)
- [Pool limits and saturation behaviour](https://zoxy.io/docs/limits/)
- [HTTP/1.1 benchmark methodology and results](https://zoxy.io/bench/)
