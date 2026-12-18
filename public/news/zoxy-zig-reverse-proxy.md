# Zoxy fixes a retry bug that could send the same POST twice

An order can go through even when the checkout page shows a `502 Bad Gateway`. The store’s server may have saved the order and lost the connection before it could send back a confirmation.

**Zoxy**, an open-source reverse proxy written in Zig, could send the order a second time if the reply went missing on a reused connection. [Version 2.3.1](https://github.com/zoxy-io/zoxy/releases/tag/v2.3.1), released December 15, stops that automatic replay of `POST` requests over HTTP/1.1 and HTTP/2.

## How an order reaches the right server

A checkout app might send all its requests to `api.shop.example`. If the app uses [Rustle, a forward proxy written in Rust](/news/rustle-forward-proxy-benchmarks/), Rustle connects to that host on its behalf. For plain HTTP requests, each Rustle worker keeps its own pool of open connections. Reusing one saves the round trip needed to open a new TCP connection.

On the store’s side, **Zoxy chooses the server**. Its routing rules can send `POST /orders` to the checkout servers and `GET /products` to the catalogue servers, both under the same hostname.

By default, Zoxy samples two checkout servers and picks the one with fewer requests in progress. If one is handling 12 orders and the other just three, the next order goes to the second. As a slow server falls behind, it receives fewer new orders.

With a cap of 12 requests per server, Zoxy skips the first server until a request finishes. Once every checkout server reaches that limit, Zoxy returns `503 Service Unavailable`.

The proxy has limits of its own. Each Zoxy process handles network traffic on one thread through Linux’s `io_uring` interface and reserves its connection slots and buffers at startup. When all connection slots are taken, it resets new connections.

## How much traffic can Zoxy handle on one core?

In [Zoxy’s December 18 benchmark](https://github.com/zoxy-io/benchmark/actions/runs/50220107761), the team configured all five reverse proxies to use **round robin**. Each proxy ran on one core and sent HTTP/1.1 requests to four servers in turn. Traffic rose from 200 to 40,000 requests per second over five minutes across 1,000 connections. Every response was 10 KiB.

The sustained rate is the highest throughput each proxy reached while serving at least 90% of incoming requests. The team measured latency at about 2,000 requests per second. The **p99** column gives the time within which 99 out of 100 requests finished.

<div class="benchmark-table">

| Proxy | Max sustained req/s | Median | p99 | Peak container memory |
| :--- | ---: | ---: | ---: | ---: |
| Zoxy 2.3.1 | 20,900 | 0.48 ms | 1.89 ms | 162.2 MiB |
| nginx 1.31 | 17,100 | 0.53 ms | 1.00 ms | 64.4 MiB |
| HAProxy 3.4.9 | 15,700 | 0.51 ms | 2.19 ms | 132.0 MiB |
| Pingora 0.9 | 9,800 | 0.52 ms | 0.90 ms | 59.0 MiB |
| Envoy 1.40.2 | 7,000 | 0.65 ms | 1.23 ms | 92.3 MiB |

</div>

Zoxy sustained **3,800 more requests per second** than nginx, a 22% lead. Its median response arrived slightly sooner, though nginx had a lower p99 and used less than half as much memory at peak.

## When Zoxy can try another server

If a checkout server refuses a new connection, it hasn’t received the order yet. With retries enabled, Zoxy can try another HTTP/1.1 server within the original connection deadline.

In the [regression test for Zoxy 2.3.1](https://github.com/zoxy-io/zoxy/pull/545/files), the connection fails a little later. A server answers a `GET`, reads a complete `POST` over the same connection, then hangs up without replying. The test checks that the client gets a `502` and the server sees the `POST` **only once**.

The customer may still have to check their order history after a `502`. A lost confirmation, though, is no longer enough for Zoxy to submit the order again.

## Sources

- [Rustle’s connection pools and worker model](https://github.com/EdouardCourty/rustle#readme)
- [Zoxy’s HTTP routing rules](https://zoxy.io/docs/routing/) and [load balancing policies](https://zoxy.io/docs/clusters-and-load-balancing/)
- [Per-server limits](https://zoxy.io/docs/per-endpoint-in-flight-cap/) and [memory pools](https://zoxy.io/docs/limits/)
- [Connection retries and replay rules](https://zoxy.io/docs/retrying-a-refused-dial/)
- [HTTP/1.1 benchmark methodology and results](https://zoxy.io/bench/)
