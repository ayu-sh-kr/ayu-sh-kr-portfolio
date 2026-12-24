# Dockyard 0.3.0 brings a lightweight Rust dashboard to Docker

[Dockyard](https://github.com/Dipendra-creator/dockyard) fits Docker's day-to-day container management into a **9.1 MB native Rust app bundle** on macOS, according to its developer, Dipendra Bhardwaj. The dashboard runs as one native process without an embedded browser, while the container engine runs separately. Version 0.3.0, released on 4 December and [shared on Hacker News on 24 December](https://news.ycombinator.com/item?id=51033154), adds engine switching and data migration.

The MIT-licensed app brings the container list, live resource charts, logs and an interactive terminal into a desktop interface. A command palette accepts actions such as `restart api`, and crash notifications report failed or unhealthy containers.

## From the Docker socket to the GPU

Rather than packaging Chromium with a web frontend, Dockyard uses [GPUI](https://gpui.rs/), the GPU-rendered Rust framework behind Zed that is also making its way into [other native desktop applications](/news/rust-native-apps-discord-gpui-rune/). It draws through Metal on macOS, DirectX on Windows and Vulkan on Linux.

The [architecture](https://github.com/Dipendra-creator/dockyard/blob/v0.3.0/docs/ARCHITECTURE.md) is equally lean on the data side. A small HTTP/1.1 client speaks directly to the Docker Engine API. Worker threads fetch container state and stream logs over an engine socket or named pipe, leaving the UI thread free to process input. Queued updates are applied in batches, so each new log line does not require a separate redraw.

## Dockyard vs Docker Desktop: memory and startup

Dipendra Bhardwaj's [benchmark](https://github.com/Dipendra-creator/dockyard/blob/v0.3.0/docs/COMPARISON.md) used an Apple M5 with 16 GB RAM, macOS 27.2.1 and Docker Desktop 4.57.0. Both apps used Docker Desktop's engine, with no containers running. Memory is summed resident set size (RSS), measured 20 seconds after launch. Window startup measures when a window appears, with one run per app and a warm file cache.

<div class="dependency-table" role="region" aria-label="Dockyard and Docker Desktop benchmark comparison" tabindex="0">

| Metric | Docker Desktop | Dockyard setup |
| :--- | :--- | :--- |
| Window startup (cold app) | 2.54 s | **0.52 s** |
| Dashboard app RSS | 518 MB | **93 MB** |
| Full UI layer RSS | 518 MB | 330 MB |
| Engine ready | 3.21 s | 2.71 s |
| Total RSS | 1,840 MB | 1,931 MB |

</div>

Dockyard's own process used **82% less RSS** than Docker Desktop's dashboard group and its window appeared about five times as quickly. The UI layer still includes a 237 MB Docker Desktop helper. The engine services and Linux VM registered a higher RSS in the Dockyard run, outweighing the UI savings. VM memory varies between boots.

That distinction matters for developers looking to reduce Docker's RAM usage. Dockyard replaces the dashboard, while a runtime such as [Kiri](/news/kiri-rust-container-runtime/) changes the layer that actually runs containers.

## Switching engines without starting over

Version 0.3.0 makes that second layer configurable. Dockyard can start Docker Desktop without opening its dashboard, or connect to Colima, OrbStack, Rancher Desktop, Podman and other Docker-compatible endpoints. The release also streams existing images and volume contents between engines and recreates networks and container configurations on the destination.

Docker Desktop retains its [Kubernetes integration](https://docs.docker.com/desktop/use-desktop/kubernetes/) and features such as Scout and extensions, which Dockyard does not implement. For day-to-day container inspection and debugging, Dockyard offers a smaller native interface with the freedom to choose the engine beneath it. The [0.3.0 release](https://github.com/Dipendra-creator/dockyard/releases/tag/v0.3.0) provides builds for macOS, Windows and Linux; macOS and Windows builds are not yet signed.
