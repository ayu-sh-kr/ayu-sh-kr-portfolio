# How Zoxy routes traffic when a backend slows down

When one of four servers starts taking twice as long to respond, a round-robin load balancer still sends it every fourth request. Over time, more requests pile up on that server.

**Zoxy**, an open-source reverse proxy and load balancer written in Zig, uses the number of requests still in progress to decide where the next request goes. By default, it picks two servers from the group and sends the request to the one with less work in progress.

## How Zoxy picks a backend

Zoxy first matches the hostname and path to a group of servers. On the same API domain, `/search` can go to the search service and `/images` to a separate group serving files.

If one search server is handling 12 requests and the other is handling three, the next request goes to the second. As work builds up on a slower server, it gets picked less often. This approach, known as the **power of two choices**, lets Zoxy make that decision without checking the load on every server.

## Reusing connections on both sides of an API

Once it has picked a server, Zoxy can reuse an open connection to it, saving the round trip needed to establish a new TCP connection. One thread per process handles network traffic through Linux’s `io_uring` interface.

The [Rustle forward proxy](/news/rustle-forward-proxy-benchmarks/) makes a similar saving on the client side. The client supplies the destination, and each Rustle worker keeps its own pool of connections for outgoing HTTP requests. On the API side, Zoxy can route successive requests from the same client to different backends, each with a connection already open.

[Zoxy 2.3.1](https://github.com/zoxy-io/zoxy/releases/tag/v2.3.1), released December 15, fixed a bug that affected reused connections. A server can process a `POST` and close the connection before its reply arrives. Zoxy [no longer repeats the request](https://github.com/zoxy-io/zoxy/pull/545/files) in that case.

## Five reverse proxies on one core

In [Zoxy’s December 18 benchmark](https://github.com/zoxy-io/benchmark/actions/runs/50220107761), the team set all five proxies to **round robin** so each sent requests to the same four servers in turn. Each proxy ran on one core. Over five minutes, traffic rose from 200 to 40,000 HTTP/1.1 requests per second across 1,000 connections. Every response was 10 KiB.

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

## When a backend reaches its limit

A slow search server can still pass its health checks. If an operator sets a limit of 12 concurrent requests, Zoxy skips that server while all 12 are in progress. If every search server is full, new searches get a `503 Service Unavailable`.

Operators can also cap the search service as a whole, leaving some of Zoxy’s fixed pool of backend connections available to other services. Even as searches back up, the proxy still has room to route requests for images.

## Sources

- [Rustle’s connection pools and worker model](https://github.com/EdouardCourty/rustle#readme)
- [Zoxy’s HTTP routing rules](https://zoxy.io/docs/routing/) and [load balancing policies](https://zoxy.io/docs/clusters-and-load-balancing/)
- [Per-server limits](https://zoxy.io/docs/per-endpoint-in-flight-cap/) and [memory pools](https://zoxy.io/docs/limits/)
- [Zoxy’s network architecture](https://zoxy.io/) and [connection replay rules](https://zoxy.io/docs/retrying-a-refused-dial/)
- [HTTP/1.1 benchmark methodology and results](https://zoxy.io/bench/)
