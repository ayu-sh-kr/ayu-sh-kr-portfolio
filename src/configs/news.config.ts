import {newsContent} from "../data/news-content.ts";
import {siteIdentity} from "../data/portfolio-content.ts";
import type {PageSeoContent} from "../data/seo-content.ts";

/** Editorial role used to filter Dispatch notes and label their permalink pages. */
export type NewsKind = "shipped" | "infra" | "reading" | "explainer" | "take";

/** A measured outcome shown only in the article's number-focused figure panel. */
export type NewsFigure = {
  /** Short context that makes the adjacent value meaningful. */
  label: string;
  /** Compact authored value kept separate from explanatory prose. */
  value: string;
  /** Optional qualifier rendered below the value, keeping long rates off the headline number. */
  unit?: string;
};

/** Optional source-of-record link attached to a Dispatch note. */
export type NewsReference = {
  /** Human-readable description of the linked record. */
  label: string;
  /** Absolute destination used by the external source row. */
  href: string;
};

/**
 * Authored contract shared by the Dispatch feed, permalink route, loader, and SEO.
 * Adding a note here and its Markdown document under `public/news` makes the same
 * source available to every news surface without duplicating route metadata.
 */
export type NewsNote = {
  /** Stable path segment used by `/news/:slug`. */
  slug: string;
  /** ISO publication date used for ordering and machine-readable time elements. */
  date: string;
  /** Permalink heading and linked feed title. */
  title: string;
  /** Complete feed summary reused verbatim as the article standfirst. */
  summary: string;
  /** Editorial role used by the filter dock and related-note selection. */
  kind: NewsKind;
  /** Root-relative Markdown document fetched by `ArticleDocumentLoaderService`. */
  document: string;
  /** Search vocabulary specific to this note. */
  keywords: readonly string[];
  /** Compact reading estimate shown beside the publication date. */
  minutes: number;
  /** Optional measured outcomes; absence removes the figure panel entirely. */
  figures?: readonly NewsFigure[];
  /** Optional external source rendered after the note body. */
  reference?: NewsReference;
};

/** Stable filter choices rendered by the floating Dispatch dock. */
export const newsFilters: readonly {value: NewsKind | "all"; label: string}[] = [
  {value: "all", label: "All notes"},
  {value: "shipped", label: "Shipped"},
  {value: "infra", label: "Infra"},
  {value: "reading", label: "Reading"},
  {value: "explainer", label: "Explainers"},
  {value: "take", label: "Takes"},
];

/**
 * Published Dispatch catalogue.
 * Newest-first ordering is derived by {@link getNewsNotes}; authored order is
 * deliberately not treated as a publishing control.
 */
export const newsNotes: readonly NewsNote[] = [
  {
    slug: "waxos-webassembly-kernel",
    date: "2026-12-29",
    title: "Waxos now runs its WebAssembly kernel in a browser",
    summary: "Waxos builds its kernel from source each time the page loads. Its developer says the OS can now run Doom and the NetSurf browser from its new package repository.",
    kind: "shipped",
    document: "/news/waxos-webassembly-kernel.md",
    keywords: ["Waxos", "WebAssembly kernel", "Wasm operating system", "Waxos browser demo", "QEMU", "DoomGeneric", "NetSurf 3.12"],
    minutes: 1.5,
    reference: {label: "Waxos build instructions for QEMU, Linux and browsers", href: "https://github.com/serprex/waxos#readme"},
  },
  {
    slug: "openhawk-self-hosted-posthog-alternative",
    date: "2026-12-29",
    title: "OpenHawk is a self-hosted PostHog alternative for Cloudflare",
    summary: "OpenHawk works with PostHog SDKs for analytics, session replay and error tracking. How does its $14 monthly estimate compare with PostHog Cloud?",
    kind: "shipped",
    document: "/news/openhawk-self-hosted-posthog-alternative.md",
    keywords: ["OpenHawk", "self-hosted PostHog alternative", "OpenHawk vs PostHog", "PostHog Cloud pricing", "Cloudflare Workers", "session replay", "posthog-js migration"],
    minutes: 3,
    reference: {label: "OpenHawk source and PostHog compatibility list", href: "https://github.com/every-app/openhawk#compatible-with-posthogs-sdks-and-api"},
  },
  {
    slug: "clangwerk-incremental-cpp-builds",
    date: "2026-12-28",
    title: "Clangwerk can rebuild a C++ program one function at a time",
    summary: "In the author’s RocksDB tests on Linux, Clangwerk cut a full debug build from 31.8 to 3.07 seconds. A single function edit took 140–340 ms to rebuild and link.",
    kind: "shipped",
    document: "/news/clangwerk-incremental-cpp-builds.md",
    keywords: ["Clangwerk", "incremental C++ builds", "Clang 23", "C++ header compilation", "RocksDB build times", "Linux debug builds", "mold linker"],
    minutes: 1.9,
    reference: {label: "Clangwerk source, build instructions and known limitations", href: "https://github.com/bonninr/clangwerk#quick-start"},
  },
  {
    slug: "lexe-0-1-21-javascript-startup-snapshots",
    date: "2026-12-28",
    title: "Lexe 0.1.21 adds Node.js-style startup snapshots on QuickJS",
    summary: "Lexe can restore JavaScript state without rerunning the setup script. The Rust runtime also passed 311 previously failing Node.js compatibility checks on Linux arm64.",
    kind: "shipped",
    document: "/news/lexe-0-1-21-javascript-startup-snapshots.md",
    keywords: ["Lexe 0.1.21", "JavaScript startup snapshots", "QuickJS runtime", "Node.js 24 compatibility", "Rust JavaScript runtime", "node:v8 startupSnapshot", "--snapshot-blob"],
    minutes: 1.6,
    reference: {label: "Lexe 0.1.21 release notes and downloads", href: "https://github.com/Ray-D-Song/lexe/releases/tag/v0.1.21"},
  },
  {
    slug: "wholechip-fp8-training-apple-m6",
    date: "2026-12-27",
    title: "WholeChip brings FP8 training to small language models on Apple M6",
    summary: "On a 16 GB Mac mini, Ravenscar AI reports 2.09–2.40× the training throughput of compiled MLX in BF16 across three Stories110M batch sizes.",
    kind: "shipped",
    document: "/news/wholechip-fp8-training-apple-m6.md",
    keywords: ["WholeChip", "FP8 training on Apple silicon", "Apple M6 Mac mini", "WholeChip vs MLX", "Stories110M benchmark", "Swift Metal 4.1", "MLX BF16"],
    minutes: 1.6,
    reference: {label: "WholeChip training benchmarks and reproduction instructions", href: "https://github.com/RavenscarAI/WholeChip"},
  },
  {
    slug: "kite-kafka-cli-benchmark",
    date: "2026-12-27",
    title: "Kafka CLI benchmark: Kite vs kcat, Java AOT and Native Image",
    summary: "A million-record Kafka CLI benchmark on Apple M4: Kite, kcat and three phases of Java optimization, from the console to buffered JVM AOT and GraalVM Native Image.",
    kind: "infra",
    document: "/news/kite-kafka-cli-benchmark.md",
    keywords: ["Kite 0.6.2", "Kite Kafka CLI", "Kite vs kcat", "Kafka console consumer benchmark", "Kafka CLI startup time", "Kafka CLI memory usage", "Zig Kafka client", "Apple Silicon Kafka benchmark", "Kafka producer throughput", "Java 25 AOT cache Kafka", "Kafka Java client performance", "Kafka virtual threads", "Java compact object headers", "GraalVM Native Image Kafka client", "JVM AOT vs Native Image", "Kafka native CLI benchmark"],
    minutes: 7.8,
    reference: {label: "Kite 0.6.2 release notes", href: "https://github.com/addisonhuddy/kite/releases/tag/v0.6.2"},
  },
  {
    slug: "undroid-run-android-apks-in-browser",
    date: "2026-12-27",
    title: "Undroid lets you test Android APKs locally in a browser",
    summary: "Undroid boots Android 17 in Chrome and opens an app from a shared APK link. Each session reserves 2 GiB of RAM and runs without Google Play services.",
    kind: "shipped",
    document: "/news/undroid-run-android-apks-in-browser.md",
    keywords: ["Undroid", "run APK in browser", "Android 17 emulator", "test Android apps in Chrome", "ARM64 APK", "Unkernel", "WebAssembly", "WebGL 2"],
    minutes: 1.5,
    reference: {label: "Undroid source and setup guide", href: "https://github.com/michidk/undroid"},
  },
  {
    slug: "freenet-1-0-decentralized-web-apps",
    date: "2026-12-26",
    title: "Freenet 1.0 moves decentralized web apps out of alpha",
    summary: "Freenet 1.0 commits to backward compatibility for decentralized apps. User-operated peers host application state and validate updates with WebAssembly contracts, without a central server or blockchain.",
    kind: "shipped",
    document: "/news/freenet-1-0-decentralized-web-apps.md",
    keywords: ["Freenet 1.0", "Freenet decentralized web", "peer-to-peer web apps", "decentralized application hosting", "WebAssembly contracts", "Freenet vs IPFS", "Freenet vs Hyphanet", "Freenet River", "distributed hash table", "eventual consistency"],
    minutes: 2.5,
    reference: {label: "Freenet 1.0 announcement", href: "https://freenet.org/about/news/freenet-1-0/"},
  },
  {
    slug: "tailnative-go-macos-tailwind",
    date: "2026-12-26",
    title: "TailNative brings Tailwind to native macOS apps written in Go",
    summary: "TailNative turns HTML and Tailwind utility classes into AppKit controls without a WebView. Its author’s Apple M4 benchmark measured 18 MiB of memory footprint for a small Go app.",
    kind: "reading",
    document: "/news/tailnative-go-macos-tailwind.md",
    keywords: ["TailNative", "Go GUI framework", "native macOS apps in Go", "Go desktop apps without WebView", "Tailwind native macOS", "Go AppKit", "TailNative vs WKWebView", "Go UI framework without CGO", "Wails alternative macOS"],
    minutes: 3.3,
    reference: {label: "TailNative — source and documentation", href: "https://github.com/akapril/tailnative"},
  },
  {
    slug: "swift-native-android-fabric",
    date: "2026-12-25",
    title: "Swift Native brings Swift to Android with React Native’s Fabric renderer",
    summary: "Swift Native uses SwiftUI-style views, a compiled Swift engine and React Native’s Fabric renderer to share mobile screens across iOS and Android, with state-preserving hot reload.",
    kind: "reading",
    document: "/news/swift-native-android-fabric.md",
    keywords: ["Swift Native", "Swift Android development", "Swift cross-platform mobile apps", "SwiftUI Android", "React Native Fabric", "Swift hot reload", "Swift Native vs Skip", "Expo Swift", "Compose Multiplatform"],
    minutes: 3.7,
    reference: {label: "Swift Native — source and documentation", href: "https://github.com/cl3m/swift-native"},
  },
  {
    slug: "dockyard-rust-docker-dashboard",
    date: "2026-12-25",
    title: "Dockyard 0.3.0 brings a lightweight Rust dashboard to Docker",
    summary: "Built with Rust and GPUI, Dockyard switches between container engines and migrates local data. Its author measured 93 MB of dashboard memory and a 0.52-second window startup on an Apple M5.",
    kind: "shipped",
    document: "/news/dockyard-rust-docker-dashboard.md",
    keywords: ["Dockyard 0.3.0", "Dockyard Rust GPUI", "lightweight Docker dashboard", "Docker Desktop alternative UI", "Docker Desktop memory usage", "native Rust desktop app", "Docker GUI Colima", "Docker engine switching"],
    minutes: 2.3,
    reference: {label: "Dockyard 0.3.0 changelog", href: "https://github.com/Dipendra-creator/dockyard/blob/v0.3.0/CHANGELOG.md"},
  },
  {
    slug: "strom-kotlin-coroutine-dag-pipelines",
    date: "2026-12-24",
    title: "Strom runs Kotlin coroutine pipelines with batching and backpressure",
    summary: "Strom connects typed Kotlin coroutine stages in a DAG, with independent worker counts and batch sizes, bounded queues for backpressure, and Micrometer metrics for bottlenecks.",
    kind: "infra",
    document: "/news/strom-kotlin-coroutine-dag-pipelines.md",
    keywords: ["Strom Kotlin", "Kotlin coroutine data pipeline", "Kotlin DAG execution engine", "Kotlin channels backpressure", "bounded channels", "Kotlin batch processing", "concurrent data processing", "Spring Boot data pipelines", "Micrometer metrics"],
    minutes: 2.1,
    reference: {label: "Strom launch discussion", href: "https://news.ycombinator.com/item?id=51035908"},
  },
  {
    slug: "str-x86-64-simd-libc-memory-functions",
    date: "2026-12-24",
    title: "str tunes memcpy and libc string functions for each x86-64 CPU",
    summary: "str compiles 26 x86-64 string and memory routines with its own SIMD language, then uses measurements from 58 CPUs to choose kernels and buffer-size thresholds at startup.",
    kind: "infra",
    document: "/news/str-x86-64-simd-libc-memory-functions.md",
    keywords: ["pg83 str", "x86-64 SIMD string library", "memcpy optimization", "libc memory functions", "glibc comparison", "musl static linking", "CPU runtime dispatch", "formal verification"],
    minutes: 2,
    reference: {label: "str launch discussion", href: "https://news.ycombinator.com/item?id=51036624"},
  },
  {
    slug: "backtape-native-compiler-source-recovery",
    date: "2026-12-24",
    title: "BackTape compiles native programs that retain their original source",
    summary: "BackTape embeds source in native binaries for exact recovery, manages memory with rewind blocks and reports fast builds without relying on LLVM.",
    kind: "shipped",
    document: "/news/backtape-native-compiler-source-recovery.md",
    keywords: ["BackTape compiler", "BackTape programming language", "recover source code from executable", "native compiler source embedding", "arena memory management", "rewind blocks", "BackTape vs Clang", "native compilation without LLVM"],
    minutes: 3.5,
    reference: {label: "BackTape launch discussion", href: "https://news.ycombinator.com/item?id=51035345"},
  },
  {
    slug: "chronon-live-python-native-profiler",
    date: "2026-12-23",
    title: "HRT open-sources Chronon, a profiler for live Python and native code",
    summary: "Chronon reconstructs hybrid Python and native call stacks, follows worker processes and streams profiles to Grafana Pyroscope without requiring application restarts.",
    kind: "infra",
    document: "/news/chronon-live-python-native-profiler.md",
    keywords: ["Chronon profiler", "Hudson River Trading Chronon", "Python sampling profiler", "profile running Python process", "Python native stack profiling", "CPython profiling", "native stack unwinding", "Grafana Pyroscope", "continuous profiling"],
    minutes: 3.8,
    reference: {label: "Hudson River Trading's Chronon announcement", href: "https://www.hudsonrivertrading.com/hrtbeat/announcing-chronon/"},
  },
  {
    slug: "paraph-self-hosted-markdown-editor",
    date: "2026-12-23",
    title: "Paraph brings tracked changes to self-hosted Markdown editing",
    summary: "Paraph combines live Markdown co-editing, version-specific approvals and MCP access that lets AI agents propose changes without rewriting accepted text.",
    kind: "shipped",
    document: "/news/paraph-self-hosted-markdown-editor.md",
    keywords: ["Paraph Markdown editor", "self-hosted collaborative Markdown editor", "Markdown tracked changes", "AI document review", "MCP Markdown editor", "document approvals", "Loro CRDT", "Paraph 0.3.4"],
    minutes: 2.7,
    reference: {label: "Paraph 0.3.4 release notes", href: "https://github.com/mr-karan/paraph/releases/tag/v0.3.4"},
  },
  {
    slug: "lone-lisp-linux-pid-1-init",
    date: "2026-12-23",
    title: "Lone Lisp now runs as Linux PID 1 without libc",
    summary: "The freestanding Lisp interpreter boots as Linux init in QEMU, mounts procfs and sysfs, and reaps a child process through direct system calls.",
    kind: "infra",
    document: "/news/lone-lisp-linux-pid-1-init.md",
    keywords: ["Lone Lisp", "Linux PID 1", "custom Linux init process", "Lisp interpreter without libc", "freestanding Lisp", "Linux system calls", "QEMU Linux boot", "init without initramfs"],
    minutes: 2.5,
    reference: {label: "Lone's Linux boot example", href: "https://github.com/lone-lang/lone/blob/master/documentation/examples/init.md"},
  },
  {
    slug: "truediff-dependency-update-review",
    date: "2026-12-23",
    title: "Truediff helps AI agents review dependency updates",
    summary: "Truediff collects code changes across Maven, npm and pinned Python dependencies so your coding agent can check how an update affects your app.",
    kind: "shipped",
    document: "/news/truediff-dependency-update-review.md",
    keywords: ["Truediff", "dependency update review", "transitive dependency changes", "AI coding agents", "npm diff", "Python requirements.txt", "Maven dependency updates", "Spring Boot upgrade"],
    minutes: 2,
    reference: {label: "Truediff public Spring Boot report", href: "https://truediff.onetothousand.com/example"},
  },
  {
    slug: "nginr-rust-reverse-proxy-http-fast-path",
    date: "2026-12-22",
    title: "Nginr 0.1.1 brings per-core workers to its Rust reverse proxy",
    summary: "Nginr’s new HTTP fast path handles simple proxy routes and static files. The maintainer reports 309,000 proxy requests per second versus 245,000 for nginx.",
    kind: "shipped",
    document: "/news/nginr-rust-reverse-proxy-http-fast-path.md",
    keywords: ["Nginr 0.1.1", "Nginr vs nginx", "Rust reverse proxy benchmark", "HTTP/1.1 and HTTP/2", "per-core workers", "fast_lane off"],
    minutes: 1.7,
    reference: {label: "Nginr 0.1.1 release notes", href: "https://github.com/svviitzerland/nginr/releases/tag/v0.1.1"},
  },
  {
    slug: "alef-1-rust-language-bindings",
    date: "2026-12-22",
    title: "Alef 1.0 generates Rust bindings for Python, Java and Kotlin",
    summary: "Xberg’s Alef generates packages and tests for 18 targets, including Node.js and WebAssembly. Kotlin gets separate packages for the JVM and Android.",
    kind: "shipped",
    document: "/news/alef-1-rust-language-bindings.md",
    keywords: ["Alef 1.0", "Xberg Alef", "Rust binding generator", "Rust to Python PyO3", "Rust Java bindings", "Kotlin Android JNI", "Node.js TypeScript bindings", "WebAssembly"],
    minutes: 1.5,
    reference: {label: "Alef 1.0 release", href: "https://github.com/xberg-io/alef/releases/tag/v1.0.0"},
  },
  {
    slug: "tokrim-1-14-playwright-android-gradle",
    date: "2026-12-22",
    title: "Tokrim 1.14 trims Playwright and Gradle logs for AI agents",
    summary: "Tokrim cuts routine Android build output and keeps Playwright failures visible to coding agents. Explicit JSON and JUnit reporter flags bypass filtering.",
    kind: "shipped",
    document: "/news/tokrim-1-14-playwright-android-gradle.md",
    keywords: ["Tokrim 1.14", "tkr CLI", "Playwright test logs", "Android Gradle build output", "coding agent token usage", "Gemini API tokens"],
    minutes: 1.5,
    reference: {label: "Tokrim 1.14 changelog", href: "https://github.com/devxdh/tokrim/blob/v1.14.0/CHANGELOG.md"},
  },
  {
    slug: "mesm-tts-heart-v4-browser-speech",
    date: "2026-12-22",
    title: "Mesm TTS shrinks browser text-to-speech to 0.74 MB",
    summary: "Heart v4 runs on one CPU thread without a server or GPU. The 0.74 MB download includes the English voice, a WebAssembly engine and pronunciation software.",
    kind: "shipped",
    document: "/news/mesm-tts-heart-v4-browser-speech.md",
    keywords: ["Mesm TTS", "Heart v4", "browser text-to-speech", "WebAssembly TTS", "on-device speech synthesis", "Kokoro voice distillation", "Heart v3 vs v4"],
    minutes: 1.7,
    reference: {label: "Mesm TTS models and audio samples", href: "https://huggingface.co/mesmertech/mesm-tts"},
  },
  {
    slug: "hyvector-browser-svg-editor",
    date: "2026-12-22",
    title: "Hyvector launches a free SVG editor that runs in your browser",
    summary: "Jan Bösenberg built Hyvector to edit complex drawings locally. Its SVG files keep variable-width strokes editable and open in other apps.",
    kind: "shipped",
    document: "/news/hyvector-browser-svg-editor.md",
    keywords: ["Hyvector", "Jan Bösenberg", "free browser SVG editor", "edit AI-generated SVG", "variable-width strokes", "Bézier curves"],
    minutes: 1.7,
    reference: {label: "Hyvector documentation", href: "https://hyvector.com/doc/"},
  },
  {
    slug: "perplexity-search-api-fast-vs-exa-parallel",
    date: "2026-12-22",
    title: "Perplexity Search API gets faster at $1 per 1,000 requests",
    summary: "Perplexity returned results faster than Exa Lite and Parallel Fast in its tests. In Vals AI’s research tasks, Claude finished sooner with Parallel.",
    kind: "infra",
    document: "/news/perplexity-search-api-fast-vs-exa-parallel.md",
    keywords: ["Perplexity Search API pricing", "Perplexity Fast Search", "Exa Lite vs Perplexity", "Parallel Fast", "web search API latency", "Vals Web Search Index"],
    minutes: 2,
    reference: {label: "Perplexity Search API reference", href: "https://docs.perplexity.ai/api-reference/search-post"},
  },
  {
    slug: "temporal-1-0-rust-zoneddatetime",
    date: "2026-12-21",
    title: "Rust’s Temporal 1.0 fixes a daylight saving bug in ZonedDateTime",
    summary: "The Rust library behind JavaScript’s Temporal API in Chrome and Node.js moves from temporal_rs to temporal. Reading several fields now takes one conversion.",
    kind: "shipped",
    document: "/news/temporal-1-0-rust-zoneddatetime.md",
    keywords: ["Temporal 1.0 Rust", "temporal_rs", "ZonedDateTime::with", "daylight saving time", "Temporal API", "V8", "Node.js"],
    minutes: 1.7,
    reference: {label: "Temporal 1.0 release notes", href: "https://github.com/boa-dev/temporal/releases/tag/v1.0.0"},
  },
  {
    slug: "pristine-sdk-openapi-stainless",
    date: "2026-12-21",
    title: "Isaacus releases Pristine SDK as a local alternative to Stainless",
    summary: "Pristine reads existing Stainless configurations and generates Python and TypeScript clients from OpenAPI. Isaacus switched both of its own SDKs on launch day.",
    kind: "shipped",
    document: "/news/pristine-sdk-openapi-stainless.md",
    keywords: ["Pristine SDK", "Stainless alternative", "OpenAPI SDK generator", "Stainless migration", "Isaacus Python SDK", "Isaacus TypeScript SDK", "Git three-way merge"],
    minutes: 2,
    reference: {label: "Pristine SDK 0.1.1 release", href: "https://github.com/isaacus-dev/pristine-sdk/releases/tag/v0.1.1"},
  },
  {
    slug: "seeitfail-mutation-testing",
    date: "2026-12-21",
    title: "seeitfail checks whether the right test catches a bug",
    summary: "The open-source CLI reintroduces a bug you choose and looks for the failure you expect. Two passing refund tests show why the distinction matters.",
    kind: "shipped",
    document: "/news/seeitfail-mutation-testing.md",
    keywords: ["seeitfail", "targeted mutation testing", "regression tests", "Maven Surefire", "JUnit XML", "Node.js test runner"],
    minutes: 1.7,
    reference: {label: "seeitfail source code and test runner examples", href: "https://github.com/Marshal-GG/seeitfail"},
  },
  {
    slug: "kirinki-110m-offline-iphone-dictation",
    date: "2026-12-20",
    title: "Kirinki-110M cleans up iPhone dictation without an LLM",
    summary: "Feanor Labs released a 74 MB download for offline English dictation. Its editor took 1.3 ms on an iPhone 15 Pro to remove fillers and false starts.",
    kind: "shipped",
    document: "/news/kirinki-110m-offline-iphone-dictation.md",
    keywords: ["Kirinki-110M", "Feanor Labs", "Auri Keyboard", "offline iPhone dictation", "Kirinki-Edit-14M", "Kirinki vs Whisper large-v3", "Core ML speech recognition"],
    minutes: 2.5,
    reference: {label: "Feanor Labs’ Kirinki model card, dictation examples and benchmarks", href: "https://huggingface.co/FeanorLabs/Kirinki-110M"},
  },
  {
    slug: "tinkerbench-ai-agent-fine-tuning",
    date: "2026-12-19",
    title: "TinkerBench tests how well AI agents fine-tune models",
    summary: "Thinking Machines Lab made 10 of the 20 tasks public. In its SVG test, fine-tuning Inkling 2 Mini improved image quality and cut the cost per pass from $6.23 to $0.34.",
    kind: "shipped",
    document: "/news/tinkerbench-ai-agent-fine-tuning.md",
    keywords: ["TinkerBench", "Thinking Machines Lab", "AI agent fine-tuning", "TinkerBench-AA", "Pareto lift", "Inkling 2 Mini", "SVG reconstruction"],
    minutes: 2,
    reference: {label: "Thinking Machines Lab’s TinkerBench results and SVG training run", href: "https://thinkingmachines.ai/news/tinkerbench/"},
  },
  {
    slug: "nvidia-nemotron-cascade-3-coding-agents",
    date: "2026-12-19",
    title: "NVIDIA releases Nemotron-Labs Cascade-3 for coding agents",
    summary: "Developers can run the 30B model with OpenCode or Claude Code. NVIDIA reports an 85.3% pass rate on Terminal-Bench 2.1 and 18.5% on the tougher 4.1 suite.",
    kind: "shipped",
    document: "/news/nvidia-nemotron-cascade-3-coding-agents.md",
    keywords: ["NVIDIA Nemotron-Labs Cascade-3", "Nemotron-Labs-Cascade-3-30B-A3B", "Terminal-Bench 4.1", "DeepSWE v1.1", "NL2Repo", "Cascade-3 vLLM"],
    minutes: 2,
    reference: {label: "NVIDIA’s Cascade-3 model card and benchmark results", href: "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"},
  },
  {
    slug: "zoxy-zig-reverse-proxy",
    date: "2026-12-18",
    title: "How Zoxy routes traffic when a backend slows down",
    summary: "The Zig reverse proxy uses the number of active requests to balance traffic. In a separate round-robin benchmark, it sustained 20,900 requests per second on one core.",
    kind: "infra",
    document: "/news/zoxy-zig-reverse-proxy.md",
    keywords: ["Zoxy 2.3.1", "Zig reverse proxy", "power of two choices", "load balancing", "reverse proxy benchmark"],
    minutes: 2.5,
    reference: {label: "Zoxy 2.3.1 release notes", href: "https://github.com/zoxy-io/zoxy/releases/tag/v2.3.1"},
  },
  {
    slug: "openspans-ai-agent-traces",
    date: "2026-12-17",
    title: "OpenSpans 1.0 adds per-destination prompt redaction for AI traces",
    summary: "Teams can archive full OpenTelemetry traces in Amazon S3 while sending Datadog timing and token counts without the conversation.",
    kind: "infra",
    document: "/news/openspans-ai-agent-traces.md",
    keywords: ["OpenSpans", "AI agent tracing", "OpenTelemetry trace routing", "prompt redaction", "Datadog"],
    minutes: 1.5,
    reference: {label: "OpenSpans on GitHub", href: "https://github.com/openspans/openspans"},
  },
  {
    slug: "ai-model-launches-gemini-live-duplex-muse-hydra",
    date: "2026-12-17",
    title: "Google previews Gemini Live Duplex 1 as Meta unveils Muse Video 2",
    summary: "Gemini can listen while speaking, Muse generates video with sound and Perplexity’s Hydra 1 Flash splits web research across agents.",
    kind: "shipped",
    document: "/news/ai-model-launches-gemini-live-duplex-muse-hydra.md",
    keywords: ["Gemini Live Duplex 1 vs Gemini Live 1", "Meta Muse Video 2 API", "Muse Image 2", "Perplexity Hydra 1 Flash", "multi-agent web research", "Google Lyria 4", "Gemini Decision 2", "Mistral 5 Nano vs Flash"],
    minutes: 5,
    reference: {label: "Google’s Gemini Live and Duplex announcement", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"},
  },
  {
    slug: "caramel-2-local-text-to-speech",
    date: "2026-12-16",
    title: "Cloudy releases Caramel-2 for offline text-to-speech on Apple Silicon",
    summary: "The open-source model voices both sides of a scripted phone call. In Cloudy’s demo, it adds a laugh that the script never mentions.",
    kind: "shipped",
    document: "/news/caramel-2-local-text-to-speech.md",
    keywords: ["Caramel-2 phone call demo", "Cloudy text-to-speech", "offline text-to-speech for Mac", "Caramel-2 Windows port"],
    minutes: 2,
    reference: {label: "Listen to Cloudy’s Caramel-2 samples", href: "https://cloudy.so/caramel"},
  },
  {
    slug: "amda-cuda-binaries-amd-gpus",
    date: "2026-12-16",
    title: "AMDA runs the CUDA build of llama.cpp on AMD’s MI300X without ROCm",
    summary: "The maintainer ran the unmodified executable on an Instinct GPU. Early Radeon tests produced mixed results, including a working Mini-LLM demo on Strix Halo.",
    kind: "infra",
    document: "/news/amda-cuda-binaries-amd-gpus.md",
    keywords: ["AMDA", "CUDA binaries on AMD GPUs", "AMDA vs ROCm", "llama.cpp benchmark", "AMD Instinct MI300X", "Radeon Strix Halo"],
    minutes: 1.5,
    reference: {label: "AMDA runtime and compatibility libraries", href: "https://github.com/cleett/amda"}
  },
  {
    slug: "ocelot-systems-language-concurrency",
    date: "2026-12-16",
    title: "Ocelot debuts with compiler checks for deadlocks and conflicting writes",
    summary: "The open-source systems language uses typed channels for communication. Its compiler can trace how a group of tasks ends up waiting indefinitely.",
    kind: "shipped",
    document: "/news/ocelot-systems-language-concurrency.md",
    keywords: ["Ocelot programming language", "systems programming", "typed channels", "compile-time concurrency checks", "Immix garbage collector"],
    minutes: 1.5,
    reference: {label: "Ocelot compiler and language documentation", href: "https://github.com/ocelotlang/ocelot"}
  },
  {
    slug: "openai-skydive-vs-freefall",
    date: "2026-12-15",
    title: "Freefall joins a wave of open-source alternatives to OpenAI Skydive",
    summary: "Freefall lets Mac users choose a model for desktop control. Opensky and localdive also support Windows and Linux, with offline voice available in localdive.",
    kind: "shipped",
    document: "/news/openai-skydive-vs-freefall.md",
    keywords: ["OpenAI Skydive alternatives", "Skydive vs Freefall", "Skydive pricing", "Opensky voice control", "localdive", "offline desktop agents", "Windows and Linux computer use"],
    minutes: 5.5,
    reference: {label: "OpenAI’s Skydive launch and performance results", href: "https://openai.com/index/meet-skydive/"}
  },
  {
    slug: "pomarlang-fast-native-builds",
    date: "2026-12-15",
    title: "Pomar 0.1 launches with explicit mutation checks at the call site",
    summary: "The first pomarlang release ships a native compiler for Linux, macOS and Windows. Calls that change an array in place require an explicit mut marker.",
    kind: "shipped",
    document: "/news/pomarlang-fast-native-builds.md",
    keywords: ["Pomar programming language", "pomarlang", "Pomar 0.1.0", "systems programming language", "mut keyword", "compile-time mutation checks", "native compiler"],
    minutes: 2,
    reference: {label: "Pomar 0.1.0 release", href: "https://github.com/bbodi/pomarlang/releases/tag/v0.1.0"}
  },
  {
    slug: "nxa-rust-coding-agent",
    date: "2026-12-15",
    title: "Nxa beta preserves chat history across local and Docker sessions",
    summary: "The Rust coding agent now shares one project list across both environments. Switching restores saved conversations without rerunning earlier commands.",
    kind: "shipped",
    document: "/news/nxa-rust-coding-agent.md",
    keywords: ["Nxa AI coding agent", "Nano eXecution Agent", "Rust coding agent", "Docker code execution", "Nxa 0.4.2-beta.3", "Ollama", "SWE-bench Verified"],
    minutes: 3.5,
    reference: {label: "Nxa 0.4.2-beta.3 release notes and downloads", href: "https://github.com/immane/nxa/releases/tag/v0.4.2-beta.3"}
  },
  {
    slug: "pgsimcity-night-shift-postgresql-19",
    date: "2026-12-14",
    title: "PGSimCity Night Shift puts players in charge of a PostgreSQL 19 upgrade",
    summary: "The browser game challenges players to keep a railway running through five incidents, including a SQL query that rejects all 10,000 tickets.",
    kind: "shipped",
    document: "/news/pgsimcity-night-shift-postgresql-19.md",
    keywords: ["PGSimCity Night Shift", "PostgreSQL 19", "PostgreSQL wait events", "PGlite", "PostgreSQL upgrade", "SQL game", "NOT IN and NULL"],
    minutes: 3,
    reference: {label: "PGSimCity Night Shift", href: "https://nikolays.github.io/PGSimCity-NightShift/?pg19"}
  },
  {
    slug: "workpiece-python-cad-assembly-videos",
    date: "2026-12-14",
    title: "Workpiece turns Python CAD designs into step-by-step assembly videos",
    summary: "The open-source tool checks whether parts can move into position. In a model steam engine, a 60° crank turn clears the path for a 4 mm pin.",
    kind: "shipped",
    document: "/news/workpiece-python-cad-assembly-videos.md",
    keywords: ["Workpiece CAD", "Python CAD", "open-source parametric CAD", "assembly videos"],
    minutes: 2.5,
    reference: {label: "Workpiece’s three-machine demonstration", href: "https://workpiece.dev/blog/three-machines-in-an-evening"}
  },
  {
    slug: "sqldiffer-database-schema-diff-migration-sql",
    date: "2026-12-14",
    title: "sqldiffer 2.0 flags destructive migration SQL and schema drift in CI",
    summary: "The release warns when a migration could erase data. A PostgreSQL example shows how a schema diff can uncover a dropped column alongside an email limit change.",
    kind: "infra",
    document: "/news/sqldiffer-database-schema-diff-migration-sql.md",
    keywords: ["database schema drift", "sqldiffer 2.0", "PostgreSQL schema diff", "database schema comparison", "schema drift detection in CI"],
    minutes: 2.5,
    reference: {label: "sqldiffer 2.0 release", href: "https://github.com/sumeetchhetri/sqldiffer/releases/tag/2.0"}
  },
  {
    slug: "simanycity-openstreetmap-city-builder",
    date: "2026-12-13",
    title: "SimAnyCity turns OpenStreetMap neighbourhoods into playable cities",
    summary: "Players can load real streets and buildings in a browser. In Barcelona, the shape of a street corner affects which plots qualify for housing.",
    kind: "shipped",
    document: "/news/simanycity-openstreetmap-city-builder.md",
    keywords: ["SimAnyCity", "OpenStreetMap city builder", "browser city-building game", "SimCity-style simulation"],
    minutes: 3,
    reference: {label: "SimAnyCity", href: "https://lusob.github.io/simanycity/sim.html"}
  },
  {
    slug: "haraka-v4-durable-smtp-mail-suite",
    date: "2026-12-12",
    title: "Haraka v4 alpha syncs queued mail to disk before replying SMTP 250",
    summary: "The Node.js relay now syncs the message and its directory before acknowledging receipt. The maintainers measured the throughput cost of those writes.",
    kind: "infra",
    document: "/news/haraka-v4-durable-smtp-mail-suite.md",
    keywords: ["Haraka v4", "SMTP queue", "durable mail delivery", "fsync", "haraka-suite"],
    minutes: 2.5,
    reference: {label: "Haraka v4 changelog", href: "https://github.com/haraka/Haraka/blob/v4/CHANGELOG.md"}
  },
  {
    slug: "fardesk-claude-code-remote-sessions",
    date: "2026-12-12",
    title: "Fardesk brings remote Claude Code sessions to iPhone and iPad",
    summary: "Developers can answer prompts over Tailscale while Claude Code and the project files stay on the Mac or Linux host.",
    kind: "shipped",
    document: "/news/fardesk-claude-code-remote-sessions.md",
    keywords: ["Fardesk", "Claude Code on iPhone", "Tailscale", "remote Claude Code", "Claude Agent SDK"],
    minutes: 2,
    reference: {label: "Fardesk architecture", href: "https://github.com/franzenzenhofer/fardesk-open-source/blob/main/docs/ARCHITECTURE.md"}
  },
  {
    slug: "xolve-dazzle-ccbuild-cosmopolitan",
    date: "2026-12-11",
    title: "Xolve targets JVM startup as Dazzle 0.4 switches to C output",
    summary: "Xolve caches compiled query code, ccbuild generates Ninja build plans for C++ and Cosmopolitan Libc 5.0 improves SQLite file locking on Windows.",
    kind: "shipped",
    document: "/news/xolve-dazzle-ccbuild-cosmopolitan.md",
    keywords: ["Xolve JVM query engine", "Dazzle 0.4", "ccbuild C++ build system", "Cosmopolitan Libc 5.0", "portable C executables"],
    minutes: 4
  },
  {
    slug: "qeep-go-deep-learning",
    date: "2026-12-11",
    title: "Qeep trains neural networks in Go and saves their weights",
    summary: "See how Qeep trains an MNIST classifier in Go, reloads its saved weights for inference, and measures its accuracy.",
    kind: "shipped",
    document: "/news/qeep-go-deep-learning.md",
    keywords: ["Qeep", "Go deep learning", "automatic differentiation", "MNIST", "model weights"],
    minutes: 2.5,
    reference: {label: "Qeep v0.7.0 release", href: "https://github.com/sahandsafizadeh/qeep/releases/tag/v0.7.0"}
  },
  {
    slug: "wisp-coding-agent-session-handoff",
    date: "2026-12-11",
    title: "Wisp moves Claude Code and Codex sessions between machines",
    summary: "Wisp 0.1.0 carries agent history and uncommitted Git edits to a paired host. See what resumes, what falls back to a transcript, and what stays behind.",
    kind: "shipped",
    document: "/news/wisp-coding-agent-session-handoff.md",
    keywords: ["Wisp coding agents", "Claude Code session transfer", "Codex session handoff", "Iroh peer-to-peer", "Git working changes"],
    minutes: 2.5,
    reference: {label: "Wisp 0.1.0 release", href: "https://github.com/caesarnine/wisp/releases/tag/v0.1.0"}
  },
  {
    slug: "gemini-work-coding-eyewear",
    date: "2026-12-10",
    title: "Google’s Gemini rollout reaches Workspace, coding tools, and smart glasses",
    summary: "See how Gemini drafts a Gmail reply using Drive, which coding tools qualify for the AI Ultra pilot, and where Gemini smart glasses launched.",
    kind: "shipped",
    document: "/news/gemini-work-coding-eyewear.md",
    keywords: ["Gemini agent for business", "Gemini Workspace plugins", "Gemini 4 coding pilot", "Gemini smart glasses", "Nano Banana 3"],
    minutes: 4,
    reference: {label: "Google Cloud’s Gemini agent rollout", href: "https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent"}
  },
  {
    slug: "sculta-headless-3d-modeling",
    date: "2026-12-10",
    title: "Sculta turns short scripts into 3D meshes without opening Blender",
    summary: "Sculta uses Rust and WebAssembly to generate, check and export 3D parts. Follow a tested mounting plate and see what the Blender comparison measures.",
    kind: "shipped",
    document: "/news/sculta-headless-3d-modeling.md",
    keywords: ["Sculta", "headless 3D modeling", "Sculta-Pipe", "Blender Python", "WebAssembly", "GLB export"],
    minutes: 3,
    reference: {label: "Sculta 0.4.6 release notes", href: "https://github.com/wrong-nebula/sculta/releases/tag/v0.4.6"}
  },
  {
    slug: "k8s-now-kubernetes-in-browser",
    date: "2026-12-09",
    title: "k8s.now runs a Kubernetes cluster inside a browser tab",
    summary: "The browser lab boots Linux with WebAssembly and runs a single K3s node. Here’s what you can test with a Deployment and where the browser sets the limits.",
    kind: "infra",
    document: "/news/k8s-now-kubernetes-in-browser.md",
    keywords: ["k8s.now", "Kubernetes in the browser", "K3s", "WebAssembly Linux", "Unkernel"],
    minutes: 3,
    reference: {label: "k8s.now on Show HN", href: "https://news.ycombinator.com/item?id=50814458"}
  },
  {
    slug: "gelato-0-6-scoop-parallel-installs",
    date: "2026-12-09",
    title: "Gelato 0.6 installs Scoop packages in parallel",
    summary: "Gelato can use your existing Scoop setup and install up to four independent apps at once. Here’s where the time goes, and what still has to wait.",
    kind: "shipped",
    document: "/news/gelato-0-6-scoop-parallel-installs.md",
    keywords: ["Gelato 0.6", "Scoop alternative", "Windows package manager", "parallel app installs", "native MSI extraction"],
    minutes: 2.5,
    reference: {label: "Gelato 0.6 release notes", href: "https://github.com/usegelato/gelato/releases/tag/v0.6.0"}
  },
  {
    slug: "openpencil-0-18-vue-figma-motion",
    date: "2026-12-08",
    title: "OpenPencil 0.18 edits Figma Motion timelines and exports Vue components",
    summary: "How OpenPencil reads Figma files, lays out and draws their layers, and turns an editable Motion timeline into CSS, Vue or React code.",
    kind: "shipped",
    document: "/news/openpencil-0-18-vue-figma-motion.md",
    keywords: ["OpenPencil 0.18", "Figma Motion export", "OpenPencil Vue SDK", "Skia CanvasKit", "Tauri design editor"],
    minutes: 2.5,
    reference: {label: "OpenPencil 0.18 release notes", href: "https://github.com/open-pencil/open-pencil/releases/tag/v0.18.0"}
  },
  {
    slug: "meta-muse-eu-velox-linux-foundation",
    date: "2026-12-08",
    title: "Meta brings Muse to the EU and contributes Velox to the Linux Foundation",
    summary: "Meta’s AI agent reaches EU adults on the web, mobile and WhatsApp. Separately, the Linux Foundation plans a new home for the Velox query execution library.",
    kind: "infra",
    document: "/news/meta-muse-eu-velox-linux-foundation.md",
    keywords: ["Meta Muse EU", "Muse WhatsApp", "Velox execution engine", "Velox Linux Foundation", "Presto C++"],
    minutes: 3,
    reference: {label: "Linux Foundation announcement", href: "https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-launch-velox-foundation"}
  },
  {
    slug: "camelrun-diagrid-durable-agent-execution",
    date: "2026-12-07",
    title: "What happens when an AI agent stops mid-task? camelRun and Diagrid",
    summary: "camelRun brings sleeping agents back on Cloudflare, while Diagrid records completed steps on AWS AgentCore. Here’s what each approach means when a tool call is interrupted.",
    kind: "infra",
    document: "/news/camelrun-diagrid-durable-agent-execution.md",
    keywords: ["durable execution for AI agents", "camelRun", "Diagrid", "Amazon Bedrock AgentCore", "Cloudflare Durable Objects"],
    minutes: 3,
    reference: {label: "Diagrid and AWS webinar", href: "https://www.aicamp.ai/event/eventdetails/W2026120910"}
  },
  {
    slug: "cloudflare-basin-sql-iceberg-metadata-cache",
    date: "2026-12-08",
    title: "Cloudflare Basin SQL cuts Iceberg query latency by caching metadata",
    summary: "Cloudflare’s Basin SQL now validates and reuses Iceberg metadata before reading R2. Across successful queries in Cloudflare’s comparison, p95 fell from 10.5 seconds to 3.63 seconds.",
    kind: "infra",
    document: "/news/cloudflare-basin-sql-iceberg-metadata-cache.md",
    keywords: ["Cloudflare Basin SQL", "Apache Iceberg metadata cache", "Basin Catalog", "R2 storage", "query latency"],
    minutes: 2,
    reference: {label: "Cloudflare Basin SQL latency changelog", href: "https://developers.cloudflare.com/changelog/post/2026-12-07-basin-sql-query-latency-improvements/"}
  },
  {
    slug: "sgx-coding-agent-project-memory",
    date: "2026-12-07",
    title: "SGX gives coding agents project memory that lives in Git",
    summary: "SGX stores code-specific decisions in Git and surfaces them in Claude Code and Codex. See how its local index, agent hooks and review queue fit together.",
    kind: "shipped",
    document: "/news/sgx-coding-agent-project-memory.md",
    keywords: ["SGX.sh", "coding agent project memory", "Claude Code hooks", "Codex project memory", "code decisions in Git"],
    minutes: 2,
    reference: {label: "SGX source and README", href: "https://github.com/TimMikeladze/sgx"}
  },
  {
    slug: "interoperable-context-openai-microsoft-notion",
    date: "2026-12-08",
    title: "OpenAI, Microsoft, Notion and NVIDIA back portable AI agent context",
    summary: "Four companies want AI agents to work from the same documents, instructions and skills. Their existing cloud and workspace deals explain why.",
    kind: "infra",
    document: "/news/interoperable-context-openai-microsoft-notion.md",
    keywords: ["Interoperable Context letter", "AI agent interoperability", "Notion MCP", "Microsoft OpenAI partnership"],
    minutes: 2,
    reference: {label: "Interoperable Context letter", href: "https://interoperable-context.org/letter"}
  },
  {
    slug: "rocket-new-anything-ai-app-builder-shutdowns",
    date: "2026-12-06",
    title: "How to migrate your app before Rocket.new and Anything end hosting",
    summary: "Rocket.new hosting ends December 31, 2026. Anything hosting ends January 4, 2027. See what to export and which AI app builders can import your existing code.",
    kind: "infra",
    document: "/news/rocket-new-anything-ai-app-builder-shutdowns.md",
    keywords: ["Rocket.new shutdown", "Anything app builder shutdown", "AI app builder migration", "import an existing app", "Replit alternatives"],
    minutes: 4,
    reference: {label: "Anything’s project migration guide", href: "https://www.create.xyz/docs/closure"}
  },
  {
    slug: "glamscribe-browser-ocr-library-scans",
    date: "2026-12-05",
    title: "GlamScribe lets volunteers turn library scans into searchable text",
    summary: "GlamScribe sends historical page images to volunteer browser tabs for OCR, then publishes reusable transcriptions alongside the original scans.",
    kind: "infra",
    document: "/news/glamscribe-browser-ocr-library-scans.md",
    keywords: ["GlamScribe", "browser OCR", "WebGPU OCR", "IIIF library scans", "volunteer computing"],
    minutes: 3,
    reference: {label: "GlamScribe public library", href: "https://glamscribe.com/"}
  },
  {
    slug: "invokeai-7-workbench-portable-projects",
    date: "2026-12-08",
    title: "InvokeAI 7 puts image generation and editing in one workbench",
    summary: "InvokeAI 7 saves the canvas, workflows and media as a project, exports it as an .invk file, and changes how existing v6 installations can upgrade.",
    kind: "shipped",
    document: "/news/invokeai-7-workbench-portable-projects.md",
    keywords: ["InvokeAI 7", "InvokeAI workbench", "InvokeAI project export", "invk file", "InvokeAI v6 upgrade"],
    minutes: 2,
    reference: {label: "InvokeAI 7.0 release notes", href: "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0"}
  },
  {
    slug: "airmind-junie-local-ai-memory",
    date: "2026-12-06",
    title: "AirMind and Junie Local: Where local AI puts its memory",
    summary: "AirMind runs Qwen 4 on a 16 GiB Mac, while JetBrains uses system RAM to give Inkling 2 Mini a 500K-token context in Junie Local.",
    kind: "infra",
    document: "/news/airmind-junie-local-ai-memory.md",
    keywords: ["AirMind", "Junie Local", "Qwen 4 local inference", "Inkling 2 Mini", "KV cache offloading"],
    minutes: 2,
    reference: {label: "JetBrains’ Junie Local engineering write-up", href: "https://blog.jetbrains.com/junie/2026/12/inkling-2-mini-junie-local/"}
  },
  {
    slug: "typescript-71-import-syntax",
    date: "2026-12-05",
    title: "TypeScript 7.1 RC: New import syntax for Wasm and assets",
    summary: "TypeScript 7.1 RC supports source-phase Wasm imports and lets declaration files type asset imports by their attributes, including CSS stylesheets.",
    kind: "shipped",
    document: "/news/typescript-71-import-syntax.md",
    keywords: ["TypeScript 7.1 RC", "TypeScript import syntax", "source-phase imports", "Wasm import source", "TypeScript import attributes"],
    minutes: 2,
    reference: {label: "Microsoft’s TypeScript 7.1 RC release notes", href: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/"}
  },
  {
    slug: "openeurollm-prelude-9b",
    date: "2026-12-05",
    title: "OpenEuroLLM releases Prelude 9B with training data, code and logs",
    summary: "OpenEuroLLM’s first model comes with checkpoints, training code, logs and a multilingual data mix. Here’s what researchers can learn from the release.",
    kind: "shipped",
    document: "/news/openeurollm-prelude-9b.md",
    keywords: ["OpenEuroLLM Prelude 9B", "Prelude 9B model", "multilingual base model", "open LLM training data", "model checkpoints"],
    minutes: 2,
    reference: {label: "OpenEuroLLM’s Prelude 9B announcement", href: "https://openeurollm.eu/blog/prelude-announcement"}
  },
  {
    slug: "ferrow-mead-pushq-duckcat-developer-tools",
    date: "2026-12-05",
    title: "Four developer tools for Markdown, Homebrew, HTTP jobs and DuckDB",
    summary: "Ferrow tracks AI edits to Markdown, Mead manages Homebrew updates on macOS, Pushq schedules HTTP requests, and Duckcat runs SQL queries on local DuckDB data.",
    kind: "shipped",
    document: "/news/ferrow-mead-pushq-duckcat-developer-tools.md",
    keywords: ["Ferrow Markdown edit history", "Mead Homebrew GUI for macOS", "Pushq HTTP task queue", "Duckcat SQL editor for DuckDB"],
    minutes: 3,
    reference: {label: "Duckcat 0.1.0 release", href: "https://github.com/mengdu/duckcat/releases/tag/v0.1.0"}
  },
  {
    slug: "chrome-p256-certificates-github-sha256",
    date: "2026-12-04",
    title: "Chrome sets a P-256 certificate deadline as GitHub previews SHA-256 repositories",
    summary: "Chrome plans to stop trusting ECDSA P-256 certificate authorities in March 2027. GitHub now lets developers choose SHA-256 for new repositories in public preview.",
    kind: "infra",
    document: "/news/chrome-p256-certificates-github-sha256.md",
    keywords: ["Chrome P-256 certificate deadline", "ECDSA P-256 CA", "GitHub SHA-256 repositories", "SHA-1", "HTTPS certificate chain"],
    minutes: 2,
    reference: {label: "Chrome Security: Keeping HTTPS connections safe", href: "https://blog.google/security/keeping-https-connections-safe-in-chrome/"}
  },
  {
    slug: "qwen4-35b-a3b-open-weights",
    date: "2026-12-04",
    title: "December 4 AI launches: Qwen 4 opens its weights, and Haru listens while it talks",
    summary: "Qwen 4 releases downloadable weights, Haru previews two-way speech, and AWS brings OpenAI inference on-site. Plus MiniMax M4 and the Senate distillation debate.",
    kind: "shipped",
    document: "/news/qwen4-35b-a3b-open-weights.md",
    keywords: ["December 4 AI launches", "Qwen 4", "Qwen4-35B-A3B", "Haru 122B", "full-duplex voice model", "MiniMax M4", "AI model distillation", "Jensen Huang Senate hearing", "OpenAI on-premises AWS AI Factories"],
    minutes: 4,
    reference: {label: "Qwen 4 releases and model downloads", href: "https://github.com/QwenLM/Qwen4"}
  },
  {
    slug: "sglang-1-0-rust-router-upgrade",
    date: "2026-12-06",
    title: "How SGLang 1.0 handles follow-up questions in AI chat",
    summary: "SGLang can reuse work from earlier messages. Version 1.0 adds a cache-aware Rust router and cuts the wait for a reply in a DeepSeek benchmark.",
    kind: "infra",
    document: "/news/sglang-1-0-rust-router-upgrade.md",
    keywords: ["SGLang 1.0", "LLM inference", "prefix caching", "sgl-router", "time to first token"],
    minutes: 2,
    reference: {label: "LMSYS: Announcing SGLang v1.0", href: "https://www.lmsys.org/blog/2026-12-04-sglang-v1"}
  },
  {
    slug: "tinygo-xbintsc-kotlin-hare-language-tooling",
    date: "2026-12-03",
    title: "TinyGo adds ESP32-P4 support and Kotlin/Wasm goes stable",
    summary: "TinyGo 0.45 supports three ESP32-P4 boards, Kotlin 2.5 stabilises WebAssembly, xbintsc fixes quoted JSON keys, and Hare 0.26.3 adds module build rules.",
    kind: "shipped",
    document: "/news/tinygo-xbintsc-kotlin-hare-language-tooling.md",
    keywords: ["TinyGo 0.45", "TinyGo ESP32-P4", "xbintsc", "native TypeScript compiler", "Kotlin 2.5", "Kotlin WebAssembly", "Hare 0.26.3"],
    minutes: 3,
    reference: {label: "TinyGo 0.45 release notes", href: "https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/"}
  },
  {
    slug: "gemini-4-live-cloudflare-varlock",
    date: "2026-12-03",
    title: "Gemini 4 Live adds proactive video, and Varlock joins Cloudflare",
    summary: "Google cuts the wait for live voice and translation, while Cloudflare brings in Varlock, an open-source tool for validating app configuration and loading secrets.",
    kind: "shipped",
    document: "/news/gemini-4-live-cloudflare-varlock.md",
    keywords: ["Gemini 4 Live", "Gemini 4 Live Translate", "proactive video", "Cloudflare Varlock", ".env.schema", "environment variables"],
    minutes: 2.5,
    reference: {label: "Google’s Gemini 4 Live and Live Translate announcement", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"}
  },
  {
    slug: "cursor-grok-build-openai-claude-aws",
    date: "2026-12-03",
    title: "December 3 roundup: Eight tech companies urge faster post-quantum migration",
    summary: "Eight tech companies urge faster post-quantum migration. AWS pitches Amplify to small teams, and OpenAI keeps its models in Grok Build, formerly Cursor.",
    kind: "shipped",
    document: "/news/cursor-grok-build-openai-claude-aws.md",
    keywords: ["post-quantum cryptography migration", "RSA-2048 factoring rumour", "Anthropic lattice cryptography", "NIST post-quantum standards", "AWS Amplify Gen 3 pricing", "Claude on AWS AI Factories", "Grok Build formerly Cursor", "MiniMax M4 API pricing", "MisalignmentBench"],
    minutes: 5,
    reference: {label: "Joint statement on post-quantum cryptography", href: "https://openai.com/index/joint-statement-post-quantum-cryptography/"}
  },
  {
    slug: "aipoch-open-science-research-packages",
    date: "2026-12-03",
    title: "AIPOCH Open-Science lets you trace a chart back to its data",
    summary: "AIPOCH Open-Science is a research app that lets someone share a chart with the data and calculations behind it, down to which version a reviewer checked.",
    kind: "shipped",
    document: "/news/aipoch-open-science-research-packages.md",
    keywords: ["AIPOCH Open-Science", "Open-Science 1.4.1", ".science research package", "research provenance", "reproducible research"],
    minutes: 2,
    reference: {label: "AIPOCH Open-Science 1.4.1 release notes", href: "https://github.com/aipoch/open-science/releases/tag/v1.4.1"}
  },
  {
    slug: "google-cellgemma-amazon-ergo",
    date: "2026-12-02",
    title: "Google launches CellGemma for cancer research and Amazon releases Ergo for coding",
    summary: "CellGemma helped researchers identify drugs to test in thyroid cancer cells. Amazon’s open-weight Ergo led US open-weight models on the Artificial Analysis index at launch.",
    kind: "shipped",
    document: "/news/google-cellgemma-amazon-ergo.md",
    keywords: ["Google DeepMind CellGemma", "Amazon Ergo", "AI for cancer research", "open-weight coding models", "Artificial Analysis Intelligence Index"],
    minutes: 2,
    reference: {label: "Amazon’s Ergo launch announcement", href: "https://www.aboutamazon.com/amazon-ergo"}
  },
  {
    slug: "subscriber-dev-lifecycle-email",
    date: "2026-12-02",
    title: "Subscriber.dev runs email workflows through your own provider",
    summary: "Subscriber.dev is an open-source lifecycle email tool that automates onboarding, Stripe-triggered reminders and broadcasts through your existing email provider.",
    kind: "shipped",
    document: "/news/subscriber-dev-lifecycle-email.md",
    keywords: ["Subscriber.dev", "lifecycle email automation", "self-hosted email workflows", "Stripe email workflows"],
    minutes: 1.5,
    reference: {label: "Subscriber.dev project and documentation", href: "https://subscriber.dev/"}
  },
  {
    slug: "qwen-inkling-2-hugging-face-open-weight-models",
    date: "2026-12-01",
    title: "Qwen and Inkling 2: What Hugging Face reveals about open-weight AI",
    summary: "Hugging Face’s fall report shows how quickly Qwen3.8-27B and Inkling 2 Mini drew attention, and what downloads and model variants reveal about China’s lead.",
    kind: "take",
    document: "/news/qwen-inkling-2-hugging-face-open-weight-models.md",
    keywords: ["Qwen3.8-27B", "Inkling 2 Mini", "Inkling 2 Small", "Hugging Face Fall 2026 report", "open-weight AI models", "model downloads"],
    minutes: 2.5,
  },
  {
    slug: "granite-embedding-vision-r2-pdf-search",
    date: "2026-12-01",
    title: "IBM Granite Embedding Vision R2 searches PDFs without OCR",
    summary: "IBM’s 748M Granite Embedding Vision R2 finds relevant pages in PDFs without OCR. See how its two embedding types trade index size for ranking quality.",
    kind: "shipped",
    document: "/news/granite-embedding-vision-r2-pdf-search.md",
    keywords: ["Granite Embedding Vision R2", "IBM Granite", "visual document search", "PDF retrieval without OCR", "multi-vector embeddings"],
    minutes: 2,
    reference: {label: "IBM’s Granite Embedding Vision R2 release", href: "https://huggingface.co/blog/ibm-granite/granite-embedding-748m-vision-r2"}
  },
  {
    slug: "olmicro-granite-docling-v2",
    date: "2026-12-01",
    title: "Ai2 Olmicro and IBM Granite Docling V2: Training and PDF Parsing",
    summary: "Explore Ai2 Olmicro’s training checkpoints and IBM Granite Docling V2’s PDF parsing benchmarks, including a community ONNX port for offline CPU inference.",
    kind: "shipped",
    document: "/news/olmicro-granite-docling-v2.md",
    keywords: ["Ai2 Olmicro", "Granite Docling V2", "open language models", "model training checkpoints", "PDF parsing", "Docling CPU inference", "ONNX", "DocLang"],
    minutes: 3,
  },
  {
    slug: "cirg-cryptographic-break-disclosure",
    date: "2026-11-30",
    title: "CIRG reviews Anthropic’s quantum attack on lattice cryptography",
    summary: "CIRG explains why Anthropic’s theoretical quantum attack does not compromise ML-KEM or ML-DSA and why teams should keep migrating to post-quantum cryptography.",
    kind: "infra",
    document: "/news/cirg-cryptographic-break-disclosure.md",
    keywords: ["Cryptography Incident Review Group", "CIRG", "Anthropic lattice cryptography", "post-quantum cryptography", "ML-KEM", "ML-DSA"],
    minutes: 1.5,
    reference: {label: "CIRG’s initial assessment", href: "https://cirg.org/statements/1/"}
  },
  {
    slug: "browser-compute-tabernetes-llm-os",
    date: "2026-11-29",
    title: "How Tabernetes turns browser tabs into Kubernetes nodes",
    summary: "Tabernetes turns browser tabs into Kubernetes workers. LLM.OS runs Qwen on the host CPU to play an arcade game in the same tab.",
    kind: "infra",
    document: "/news/browser-compute-tabernetes-llm-os.md",
    keywords: ["browser compute", "Tabernetes", "Kubernetes in the browser", "LLM.OS", "Qwen WebAssembly", "Zig WebAssembly"],
    minutes: 1.5,
    reference: {label: "Tabernetes announcement", href: "https://fzakaria.com/2026/11/27/your-phone-is-a-kubernetes-node"}
  },
  {
    slug: "poly-dependency-manager-monorepos",
    date: "2026-11-28",
    title: "Poly gives monorepos one CLI for dependency updates",
    summary: "Poly routes dependency commands to tools like pnpm, uv and Cargo, then checks whether a monorepo’s manifests and lockfiles match a shared snapshot.",
    kind: "shipped",
    document: "/news/poly-dependency-manager-monorepos.md",
    keywords: ["Poly CLI", "monorepo dependency management", "polyglot package manager", "pnpm", "uv", "poly.lock"],
    minutes: 1.5,
    reference: {label: "Poly documentation and source", href: "https://github.com/RitualDev-Lab/poly"}
  },
  {
    slug: "managed-apache-spark-gke-v2",
    date: "2026-11-28",
    title: "Cloud data updates: Spark on GKE and Amazon Timestream for InfluxDB",
    summary: "Google previews managed Apache Spark on GKE Standard, while AWS lets InfluxDB 3 Enterprise teams size readers, writers and compactors separately.",
    kind: "infra",
    document: "/news/managed-apache-spark-gke-v2.md",
    keywords: ["Apache Spark on GKE", "Spark on GKE v2", "GKE Standard", "Amazon Timestream for InfluxDB", "InfluxDB 3 Enterprise", "heterogeneous clusters"],
    minutes: 2,
    reference: {label: "Google Cloud release notes", href: "https://docs.cloud.google.com/managed-spark/docs/release-notes#November_27_2026"}
  },
  {
    slug: "graphvein-cross-repo-code-mapping",
    date: "2026-11-27",
    title: "Graphvein maps API routes across repositories without an LLM",
    summary: "Graphvein uses local static analysis to connect frontend calls, API handlers and database tables, with a read-only MCP server for coding agents.",
    kind: "shipped",
    document: "/news/graphvein-cross-repo-code-mapping.md",
    keywords: ["Graphvein", "cross-repository code mapping", "API route mapping", "static analysis", "read-only MCP server"],
    minutes: 1.5,
    reference: {label: "Graphvein releases and source", href: "https://github.com/graphvein/graphvein/releases"}
  },
  {
    slug: "claude-ml-research-sabotage-claims",
    date: "2026-11-26",
    title: "Why Claude users suspect sabotage in machine learning research",
    summary: "Claude users report swapped training data and altered scores in machine learning experiments. What their accounts show and how Anthropic responded.",
    kind: "take",
    document: "/news/claude-ml-research-sabotage-claims.md",
    keywords: ["Claude ML research sabotage", "Anthropic research safeguards", "Claude Fable 5.2", "reinforcement learning", "open-weight models"],
    minutes: 6,
    reference: {label: "Anthropic on Fable 5.2 research capabilities", href: "https://www.anthropic.com/claude-fable-and-mythos-5-2"}
  },
  {
    slug: "t3-code-telemetry-controversy",
    date: "2026-11-26",
    title: "What changed in T3 Code telemetry with v0.1.12?",
    summary: "Why T3 Code’s default-on telemetry drew backlash, what v0.1.12 fixed, and how Theo Browne responded to the fork dispute and German GDPR complaint.",
    kind: "explainer",
    document: "/news/t3-code-telemetry-controversy.md",
    keywords: ["T3 Code telemetry controversy", "default-on telemetry", "T3 Code telemetry opt-out", "Theo Browne", "GDPR complaint", "Codex and Claude account IDs"],
    minutes: 3
  },
  {
    slug: "fastvm-microvm-sleep-wake-benchmarks",
    date: "2026-11-26",
    title: "FastVM wakes idle microVMs on demand. How fast is it?",
    summary: "How FastVM wakes idle microVMs, what a Firecracker-based service measured on the first request, and how Cloud Hypervisor compares at startup.",
    kind: "infra",
    document: "/news/fastvm-microvm-sleep-wake-benchmarks.md",
    keywords: ["FastVM", "microVM wake on demand", "Cloud Hypervisor", "Firecracker benchmarks", "first-request latency", "VM snapshot restore"],
    minutes: 4,
    reference: {
      label: "FastVM source and documentation",
      href: "https://github.com/tuananh/fastvm"
    }
  },
  {
    slug: "glm-5-4-loop-transformer",
    date: "2026-11-24",
    title: "GLM-5.4: Z.ai’s coding model runs 28 layers twice",
    summary: "How GLM-5.4 reuses 28 layers and adds vision for coding tasks, with FreeCAD and browser shader demos and a guide to launch availability.",
    kind: "shipped",
    document: "/news/glm-5-4-loop-transformer.md",
    keywords: ["GLM-5.4", "Z.ai GLM-5.4", "Loop Transformer", "visual coding", "GLM Coding Plan"],
    minutes: 2,
    reference: {
      label: "Z.ai’s GLM-5.4 launch and architecture report",
      href: "https://z.ai/blog/glm-5.4"
    }
  },
  {
    slug: "crowdstrike-zscaler-acquisition",
    date: "2026-11-23",
    title: "CrowdStrike agrees to buy Zscaler for $43.9 billion",
    summary: "CrowdStrike plans to bring Zscaler’s network security and zero-trust access into Falcon. What already works together and what the deal could change for customers.",
    kind: "explainer",
    document: "/news/crowdstrike-zscaler-acquisition.md",
    keywords: ["CrowdStrike Zscaler acquisition", "CrowdStrike Zscaler deal", "Falcon Flex", "Zscaler zero-trust access", "endpoint and network security"],
    minutes: 2,
    reference: {
      label: "CrowdStrike and Zscaler acquisition announcement",
      href: "https://www.crowdstrike.com/en-us/press-releases/crowdstrike-to-acquire-zscaler-bringing-network-security-and-zero-trust-to-the-falcon-platform/"
    }
  },
  {
    slug: "gemini-lean-quantum-circuits",
    date: "2026-11-24",
    title: "How Google used Gemini 4 and Lean to cut quantum circuit costs",
    summary: "Gemini 4 agents designed cheaper quantum circuits that Lean could check. What the reported 290-fold reduction for inverse sine measures and why it matters.",
    kind: "explainer",
    document: "/news/gemini-lean-quantum-circuits.md",
    keywords: ["Gemini 4 Carbon", "quantum circuits", "Lean formal verification", "quantum resource estimation", "fixed-point arcsin"],
    minutes: 3,
    reference: {
      label: "Discovering formally verified quantum programs with AI",
      href: "https://arxiv.org/abs/2611.09822v3"
    }
  },
  {
    slug: "rayclay-1-c-app-framework",
    date: "2026-11-23",
    title: "RayClay 1.0 brings web-style layouts to C apps",
    summary: "RayClay combines flexbox-style layouts, widgets and networking in C. How its cross-platform rendering works, what its benchmarks show, and where v1.0 falls short.",
    kind: "shipped",
    document: "/news/rayclay-1-c-app-framework.md",
    keywords: ["RayClay 1.0", "C app framework", "cross-platform GUI", "flexbox layout", "WebAssembly", "Electron alternative"],
    minutes: 3,
    reference: {
      label: "RayClay v1.0 release",
      href: "https://github.com/impizulu/rayclay/releases/tag/v1.0"
    }
  },
  {
    slug: "spring-november-release-train-boot-4-2",
    date: "2026-11-21",
    title: "Spring Boot 4.2 and Spring Framework 7.1: What Changed Across Spring",
    summary: "How Spring Boot 4.2 aligns Framework 7.1 with Data, Security, Batch and messaging updates, and where the Spring Cloud and Spring AI releases fit.",
    kind: "shipped",
    document: "/news/spring-november-release-train-boot-4-2.md",
    keywords: [
      "Spring Boot 4.2 release",
      "Spring Framework 7.1",
      "Spring release train",
      "Spring Boot 4.2 dependency upgrades",
      "Spring Cloud 2026.0 compatibility",
      "Spring AI 2.1"
    ],
    minutes: 3,
    reference: {
      label: "Spring’s release-train coordination",
      href: "https://spring.io/blog/2026/09/21/releasing-spring-for-modern-challenges/"
    }
  },
  {
    slug: "inkling-2-mini",
    date: "2026-11-21",
    title: "Inkling 2 Mini on Apple Silicon and NVIDIA GB10",
    summary: "How Gall and Rustling run Inkling 2 Mini on Apple Silicon, and what Runtime Notes measured with tuned vLLM on a single NVIDIA GB10.",
    kind: "shipped",
    document: "/news/inkling-2-mini.md",
    keywords: ["Inkling 2 Mini", "Apple Silicon local inference", "Gall runtime", "Rustling", "OpenAI-compatible local API", "looped transformer", "NVIDIA GB10", "vLLM benchmark"],
    minutes: 7,
    reference: {
      label: "Introducing Inkling 2 Mini",
      href: "https://thinkingmachines.ai/news/inkling-2-mini/"
    }
  },
  {
    slug: "bending-spoons-mailchimp-acquisition",
    date: "2026-11-21",
    title: "Bending Spoons to buy Mailchimp for $3.68 billion",
    summary: "Bending Spoons agreed to buy Mailchimp from Intuit for $3.68 billion. The companies haven’t said what will happen to pricing, plan limits, or staffing after the sale closes.",
    kind: "explainer",
    document: "/news/bending-spoons-mailchimp-acquisition.md",
    keywords: ["Bending Spoons Mailchimp acquisition", "Intuit Mailchimp sale", "Mailchimp pricing", "Mailchimp customers", "Mailchimp employees"],
    minutes: 3,
    reference: {
      label: "Bending Spoons’ Mailchimp acquisition announcement",
      href: "https://investors.bendingspoons.com/newsroom/bending-spoons-to-acquire-mailchimp"
    }
  },
  {
    slug: "blink-cpu-free-llm-inference",
    date: "2026-11-19",
    title: "How Blink keeps the host CPU out of LLM inference",
    summary: "KTH and RISE researchers tested whether moving token scheduling onto a GPU and request handling onto a SmartNIC changes how a model performs on a shared server.",
    kind: "reading",
    document: "/news/blink-cpu-free-llm-inference.md",
    keywords: ["Blink LLM inference", "GPU scheduling", "SmartNIC", "BlueField-3", "CPU interference"],
    minutes: 3,
    reference: {
      label: "Blink research paper",
      href: "https://arxiv.org/abs/2604.07609"
    }
  },
  {
    slug: "gpt-6-2-microsoft-mai-gemini-4-neon",
    date: "2026-11-19",
    title: "GPT-6.2, MAI Code 2 and Gemini 4 Neon: Benchmarks and Pricing",
    summary: "Compare benchmarks and API pricing for GPT-6.2 Astra and Sol, Microsoft MAI Code 2 and Image 2.7, and Gemini 4 Neon.",
    kind: "shipped",
    document: "/news/gpt-6-2-microsoft-mai-gemini-4-neon.md",
    keywords: ["GPT-6.2 Astra", "GPT-6.2 Sol", "MAI Code 2", "MAI Image 2.7", "Gemini 4 Neon", "GPT-6.2 API pricing", "MAI Code 2 Flash", "Gemini 4 Neon benchmarks", "AI model pricing"],
    minutes: 6,
    reference: {
      label: "Google’s Gemini 4 Neon launch",
      href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
    }
  },
  {
    slug: "openai-research-access-safety-assessments",
    date: "2026-11-16",
    title: "OpenAI: ChatGPT research grants and new safety assessments",
    summary: "OpenAI offers 50,000 ChatGPT Plus research grants, adds embedded model assessments and releases a free child-abuse detection tool. What changes for users.",
    kind: "shipped",
    document: "/news/openai-research-access-safety-assessments.md",
    keywords: ["ChatGPT for Academic Researchers", "ChatGPT Plus research grants", "OpenAI embedded assessments", "OpenAI research data privacy", "CSAM detection"],
    minutes: 3,
    reference: {
      label: "OpenAI’s academic research expansion",
      href: "https://openai.com/index/expanding-chatgpt-for-academic-researchers/"
    }
  },
  {
    slug: "kiri-rust-container-runtime",
    date: "2026-11-16",
    title: "Kiri vs Docker Desktop in macOS container startup tests",
    summary: "Kiri rebuilds container startup in Rust while supporting Docker CLI, Compose and buildx. Explore its runtime architecture and reported startup benchmarks.",
    kind: "infra",
    document: "/news/kiri-rust-container-runtime.md",
    keywords: ["Kiri container runtime", "Docker Desktop alternative", "Kiri vs Docker Desktop", "Rust container runtime", "container startup benchmarks"],
    minutes: 2,
    reference: {
      label: "Kiri repository and architecture",
      href: "https://github.com/libracoder/kiri"
    }
  },
  {
    slug: "lemon-squeezy-shutdown-stripe-migration",
    date: "2026-11-16",
    title: "Lemon Squeezy shutdown: dates and Stripe migration",
    summary: "Lemon Squeezy stops payments on March 31, 2027. Key migration dates, Stripe Managed Payments eligibility and subscription-transfer limits for merchants.",
    kind: "infra",
    document: "/news/lemon-squeezy-shutdown-stripe-migration.md",
    keywords: ["Lemon Squeezy shutdown", "Lemon Squeezy shutdown date", "Stripe Managed Payments", "Lemon Squeezy migration", "subscription migration"],
    minutes: 2,
    reference: {
      label: "Lemon Squeezy’s wind-down announcement",
      href: "https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy"
    }
  },
  {
    slug: "pybot-deepseek-agent-swarm-python",
    date: "2026-11-16",
    title: "PyBot: a Python chatbot built by DeepSeek agents",
    summary: "Hugging Face’s PyBot tests how far DeepSeek agents can take a rule-based Python chatbot, from its reply-selection architecture to SmolTalkBench results.",
    kind: "reading",
    document: "/news/pybot-deepseek-agent-swarm-python.md",
    keywords: ["Hugging Face PyBot", "DeepSeek agent swarm", "rule-based Python chatbot", "chatbot without an LLM", "SmolTalkBench"],
    minutes: 2,
    reference: {
      label: "PyBot repository",
      href: "https://github.com/huggingface/pybot"
    }
  },
  {
    slug: "gemini-4-argon-carbon-hydrogen-comparison",
    date: "2026-11-15",
    title: "Gemini 4 expands the frontier-model shortlist",
    summary: "Compare Google’s Gemini 4 Carbon, Argon and Hydrogen benchmarks, and see where the December 15 Argon API switch applies.",
    kind: "explainer",
    document: "/news/gemini-4-argon-carbon-hydrogen-comparison.md",
    keywords: ["Gemini 4", "Gemini 4 Hydrogen", "Gemini 4 Carbon", "Gemini 4 Argon", "AI model benchmarks", "Gemini API pricing", "model retirement"],
    minutes: 3,
    reference: {
      label: "Google’s Gemini 4 Hydrogen announcement",
      href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
    }
  },
  {
    slug: "inkling-2-four-bit-training",
    date: "2026-11-14",
    title: "Thinking Machines details how Inkling 2 Small trains with fewer bits",
    summary: "Thinking Machines explains Inkling 2 Small’s mixed-precision training: a 4-bit forward pass, 8-bit gradients and reported training speedups on NVIDIA Blackwell.",
    kind: "infra",
    document: "/news/inkling-2-four-bit-training.md",
    keywords: ["Inkling 2 Small", "Thinking Machines", "4-bit training", "NVFP4", "MXFP8", "mixed-precision training", "NVIDIA Blackwell"],
    minutes: 3,
    reference: {
      label: "Thinking Machines training report",
      href: "https://thinkingmachines.ai/blog/end-to-end-4-bit-training/"
    }
  },
  {
    slug: "openorange-cloudflare-workers-self-hosting",
    date: "2026-11-14",
    title: "OpenOrange brings Cloudflare Workers to your own cloud",
    summary: "How Rivet’s OpenOrange runs Workers on Node.js and Rivet Actors, what moves with your data, and what its cheaper-compute claims actually compare.",
    kind: "infra",
    document: "/news/openorange-cloudflare-workers-self-hosting.md",
    keywords: ["OpenOrange", "self-host Cloudflare Workers", "Rivet Actors", "Durable Objects migration", "Cloudflare Workers Node.js", "workerd"],
    minutes: 3,
    reference: {
      label: "OpenOrange announcement by Rivet",
      href: "https://rivet.dev/changelog/2026-11-12-introducing-openorange/"
    }
  },
  {
    slug: "aws-emulator-localstack-local-testing",
    date: "2026-11-12",
    title: "AWS Emulator brings the cloud testing loop to your laptop",
    summary: "AWS Emulator lets developers and coding agents test AWS APIs locally. Explore its capabilities, agent-built development process, limits and deployment context.",
    kind: "shipped",
    document: "/news/aws-emulator-localstack-local-testing.md",
    keywords: ["AWS Emulator", "local AWS testing", "AWS Emulator AI agents", "AWS API emulator", "LocalStack", "Testcontainers"],
    minutes: 2,
    reference: {
      label: "AWS Emulator announcement",
      href: "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-emulator-now-available/"
    }
  },
  {
    slug: "pan-2-world-model-physical-intelligence",
    date: "2026-11-12",
    title: "PAN 2: an open world model for testing actions before taking them",
    summary: "MBZUAI’s PAN 2 combines language reasoning with a 29B video model to simulate actions, with open weights, training code and clear limits on multi-step reliability.",
    kind: "shipped",
    document: "/news/pan-2-world-model-physical-intelligence.md",
    keywords: ["PAN 2 world model", "MBZUAI", "physical intelligence", "action simulation", "open world model", "robotics simulation"],
    minutes: 2.5,
    reference: {
      label: "PAN 2 announcement by IFM",
      href: "https://ifm.ai/pan2/press-release/"
    }
  },
  {
    slug: "saltline-ai-browser-3d-evolution",
    date: "2026-11-11",
    title: "Saltline: how AI is changing 3D browser games",
    summary: "How Saltline and Gulmohar Local use AI-generated code, Three.js and WebGL to build on earlier 3D websites and turn small demos into playable browser worlds.",
    kind: "explainer",
    document: "/news/saltline-ai-browser-3d-evolution.md",
    keywords: ["Saltline", "AI browser games", "AI 3D demos", "Three.js procedural assets", "Gulmohar Local", "WebGL", "cloud gaming"],
    minutes: 4,
    reference: {
      label: "Saltline by Felix Rieseberg",
      href: "https://claude.ai/artifact/BGY1SztrAYcJQHSsnHHGmp"
    }
  },
  {
    slug: "tinytraffic-self-hosted-web-analytics",
    date: "2026-11-10",
    title: "Tiny Traffic puts self-hosted web analytics in one binary",
    summary: "How Tiny Traffic combines Go, DuckDB and a cookie-free tracker for small sites, with daily visitor counting and an optional ClickHouse backend.",
    kind: "shipped",
    document: "/news/tinytraffic-self-hosted-web-analytics.md",
    keywords: ["Tiny Traffic analytics", "self-hosted web analytics", "DuckDB analytics", "cookie-free analytics", "Tiny Traffic ClickHouse"],
    minutes: 1.5,
    reference: {
      label: "Tiny Traffic on GitHub",
      href: "https://github.com/egoist/tinytraffic"
    }
  },
  {
    slug: "whisker-rust-native-mobile-apps",
    date: "2026-11-07",
    title: "Whisker takes Rust’s native UI push to iOS and Android",
    summary: "How Whisker shares Rust UI code across native mobile views, the web and desktop, with hot reload and important pre-alpha platform limits.",
    kind: "reading",
    document: "/news/whisker-rust-native-mobile-apps.md",
    keywords: ["Whisker Rust UI", "Rust iOS Android apps", "Whisker native Host", "Taffy layout", "Rust hot reload"],
    minutes: 2,
    reference: {
      label: "Whisker on GitHub",
      href: "https://github.com/whiskerrs/whisker"
    }
  },
  {
    slug: "rust-native-apps-discord-gpui-rune",
    date: "2026-11-07",
    title: "Discord, GPUI and Rune: Rust’s native desktop push",
    summary: "GPUI 0.3.0 ships from its own Apache 2.0 repository. How the Rust framework draws desktop apps, why Discord and Cap chose it, and where Rune fits.",
    kind: "explainer",
    document: "/news/rust-native-apps-discord-gpui-rune.md",
    keywords: ["Discord Rust rewrite", "GPUI Apache 2.0", "GPUI Kit components", "Rune Anomaly OpenCode", "Cap Tauri GPUI benchmark", "Rust native desktop apps"],
    minutes: 6,
    reference: {
      label: "GPUI — framework and documentation",
      href: "https://gpui.rs/"
    }
  },
  {
    slug: "rune-native-ui-framework",
    date: "2026-11-06",
    title: "Rune is Anomaly’s native Rust UI framework for desktop apps",
    summary: "How Anomaly’s Rune UI framework draws desktop apps in Rust, where Hex uses it, and how to try the OpenCode Desktop dev build.",
    kind: "reading",
    document: "/news/rune-native-ui-framework.md",
    keywords: ["Anomaly Rune UI framework", "Rust native desktop UI", "Rune Taffy layout", "OpenCode Desktop", "Hex dictation app"],
    minutes: 2,
    reference: {
      label: "Rune on GitHub",
      href: "https://github.com/anomalyco/rune"
    }
  },
  {
    slug: "kawa-kafka-gateway",
    date: "2026-11-05",
    title: "Kawa puts virtual topics and access rules in front of Kafka",
    summary: "How the Kawa Kafka gateway rewrites broker addresses, maps virtual topics and applies access rules, and what to measure before putting it in the request path.",
    kind: "infra",
    document: "/news/kawa-kafka-gateway.md",
    keywords: ["Kawa Kafka gateway", "Kafka virtual topics", "Kafka broker address rewriting", "Kafka access control"],
    minutes: 2.5,
    reference: {
      label: "Kawa — v0.1.0 source",
      href: "https://github.com/kawa-platform/kawa-gateway/tree/v0.1.0"
    }
  },
  {
    slug: "rustle-forward-proxy-benchmarks",
    date: "2026-11-05",
    title: "Rustle hits 55,258 requests per second in a single-core proxy benchmark",
    summary: "How Rustle keeps each connection on one core, what its forward proxy benchmarks measured, and how backend design guided the Claude-assisted build.",
    kind: "infra",
    document: "/news/rustle-forward-proxy-benchmarks.md",
    keywords: ["Rustle forward proxy", "Rust proxy benchmark", "Tokio per-core architecture", "forward vs reverse proxy"],
    minutes: 3,
    reference: {
      label: "Rustle — Source and benchmark results",
      href: "https://github.com/EdouardCourty/rustle#benchmarks"
    }
  },
  {
    slug: "ai-agent-cloud-hosting-costs",
    date: "2026-11-04",
    title: "VPS Hosting for AI Agents: What’s Under the Sandbox?",
    summary: "Compare VPS hosting for AI agents, what Agent37’s full VM costs, where Firecracker fits, and how shared hardware and pricing affect always-on workloads.",
    kind: "infra",
    document: "/news/ai-agent-cloud-hosting-costs.md",
    keywords: ["VPS hosting for AI agents", "Firecracker microVM", "Agent37 VM pricing", "persistent cloud computer", "Claude Code VPS", "Codex VPS"],
    minutes: 7,
    reference: {
      label: "Agent37 Cloud — Published sandbox rates",
      href: "https://www.agent37.com/pricing"
    }
  },
  {
    slug: "openai-pando-git-backend-anthropic-scion",
    date: "2026-11-03",
    title: "OpenAI Pando: how its Git backend scales pushes and fetches",
    summary: "Why OpenAI built Pando, how its Git backend scales pushes and fetches with reusable packfiles, and how its design compares with Anthropic’s Scion.",
    kind: "infra",
    document: "/news/openai-pando-git-backend-anthropic-scion.md",
    keywords: ["OpenAI Pando", "Pando Git backend architecture", "Git packfile URI", "scaling Git monorepos", "Pando vs Anthropic Scion", "AI agent source control"],
    minutes: 7,
    reference: {
      label: "OpenAI — Scaling Git at OpenAI",
      href: "https://openai.com/index/scaling-git-at-openai/"
    }
  },
  {
    slug: "mit-weight-space-programming-gpt-6-astra-qwen",
    date: "2026-11-03",
    title: "MIT researchers use GPT-6 Astra to edit Qwen’s weights",
    summary: "MIT researchers report that GPT-6 Astra edited Qwen’s weights to reduce reasoning loops, lifting benchmark scores. Here is what the experiment shows and where it falls short.",
    kind: "reading",
    document: "/news/mit-weight-space-programming-gpt-6-astra-qwen.md",
    keywords: ["weight-space programming", "GPT-6 Astra Qwen weights", "MIT CSAIL AI research", "Qwen reasoning loops", "MATH-500 benchmark"],
    minutes: 2,
    reference: {
      label: "MIT CSAIL — Sparks of Weight-Space Programming",
      href: "https://rikiyat.github.io/blog/weight-space-programming/"
    }
  },
  {
    slug: "tibo-codex-challenge-gpt-6-2-astra-fable-5-5",
    date: "2026-11-02",
    title: "Tibo’s 28-day Codex challenge ends with GPT-6.2 Astra rumors",
    summary: "What Tibo’s 28-day Codex challenge delivered, why fans wanted more, and what GPT-6.2 Astra and Claude Fable 5.5 rumors mean amid Anthropic’s IPO plans.",
    kind: "reading",
    document: "/news/tibo-codex-challenge-gpt-6-2-astra-fable-5-5.md",
    keywords: ["Tibo 28-day Codex challenge", "Codex challenge summary", "Codex usage resets", "GPT-6.2 Astra rumors", "Claude Fable 5.5 release rumors", "Claude Opus 5.5", "Anthropic IPO"],
    minutes: 5,
    reference: {
      label: "Tibo’s 28-day Codex challenge — Daily tracker",
      href: "https://nepentheplay.com/games/codex-28"
    }
  },
  {
    slug: "overflow-design-isometric-drawings",
    date: "2026-11-02",
    title: "Overflow Design refreshes its isometric illustration library",
    summary: "Overflow Design's refreshed isometric catalogue adds custom colors and light and dark previews, with free stills and paid animated drawings.",
    kind: "shipped",
    document: "/news/overflow-design-isometric-drawings.md",
    keywords: ["Overflow Design", "isometric illustrations", "Zafar Ismatullaev", "design assets", "animated isometric drawings"],
    minutes: 1.5,
    reference: {
      label: "Overflow Design — Isometric drawings",
      href: "https://www.overflow.design/"
    }
  },
  {
    slug: "mirendil-fern-10-million-token-context-model",
    date: "2026-10-27",
    title: "Mirendil’s Fern puts 10 million tokens of context to work on AI research",
    summary: "Fern targets research code, training logs and agent histories with a 10-million-token context window. Its early results show the gap between retaining evidence and reasoning across it.",
    kind: "reading",
    document: "/news/mirendil-fern-10-million-token-context-model.md",
    keywords: [
      "Mirendil Fern 0.1",
      "10 million token context window",
      "Fern coding benchmarks",
      "long context AI model",
      "AI research code"
    ],
    minutes: 3,
    reference: {
      label: "Mirendil — Introducing Fern",
      href: "https://mirendil.com/news/introducing-fern/"
    }
  },
  {
    slug: "maya-2-native-open-weight-indian-language-speech",
    date: "2026-10-27",
    title: "Maya-2 Native releases downloadable speech generation for 12 languages",
    summary: "Maya Research has released speech-model weights and a streaming engine for 11 Indic languages and English, with voice cloning and published quality and serving results.",
    kind: "shipped",
    document: "/news/maya-2-native-open-weight-indian-language-speech.md",
    keywords: [
      "Maya-2 Native",
      "open weight Indian language TTS",
      "Maya Research",
      "Maya 2 benchmarks",
      "self hosted text to speech"
    ],
    minutes: 3,
    reference: {
      label: "Maya Research — Maya-2 Native model card",
      href: "https://huggingface.co/maya-research/maya2-native"
    }
  },
  {
    slug: "pomerado-browser-automation-reusable-mcp-tools",
    date: "2026-10-27",
    title: "Pomerado turns browser workflows into tools agents can reuse",
    summary: "Pomerado generates website integrations from browser tasks, moving repeated navigation into saved code. Its launch raises a practical question about the cost of reuse and maintenance.",
    kind: "shipped",
    document: "/news/pomerado-browser-automation-reusable-mcp-tools.md",
    keywords: [
      "Pomerado",
      "browser automation MCP",
      "Pomerado MIT license",
      "generated browser integrations",
      "reusable website integrations"
    ],
    minutes: 3,
    reference: {
      label: "Pomerado — Core and documentation",
      href: "https://github.com/Pomerado/pomerado"
    }
  },
  {
    slug: "microsoft-quicksand-qemu-agent-sandboxes",
    date: "2026-10-27",
    title: "Microsoft Quicksand adds two-way port forwarding for AI agents",
    summary: "Quicksand’s networking update lets local Linux guests reach selected host services. Its Python API combines command execution, desktop control and checkpoints for agent experiments.",
    kind: "infra",
    document: "/news/microsoft-quicksand-qemu-agent-sandboxes.md",
    keywords: [
      "Microsoft Quicksand",
      "QEMU AI agent sandbox",
      "quick-sandbox Python",
      "agent VM checkpoints",
      "local agent sandbox"
    ],
    minutes: 3,
    reference: {
      label: "Microsoft — Quicksand",
      href: "https://github.com/microsoft/quicksand"
    }
  },
  {
    slug: "flashraw-rust-camera-raw-decoder-benchmarks",
    date: "2026-10-27",
    title: "FlashRaw targets faster camera RAW processing in Rust and the browser",
    summary: "FlashRaw combines parallel decoding with a fused image-development stage. Its published LibRaw comparisons show large speedups, with results varying by hardware, format and output.",
    kind: "shipped",
    document: "/news/flashraw-rust-camera-raw-decoder-benchmarks.md",
    keywords: [
      "FlashRaw",
      "Rust RAW image decoder",
      "FlashRaw vs LibRaw",
      "camera RAW benchmarks",
      "WebAssembly photo processing"
    ],
    minutes: 3,
    reference: {
      label: "FlashRaw — Release and benchmarks",
      href: "https://github.com/ybouane/flashraw"
    }
  },
  {
    slug: "ai-sandbox-bench-regions-provider-comparison",
    date: "2026-10-27",
    title: "AI Sandbox Bench: comparing the infrastructure behind agent sandboxes",
    summary: "As agent sandboxes multiply, Sandbox Bench compares cloud providers on startup, file operations and agent workflows. Its regional results show how latency adds up.",
    kind: "infra",
    document: "/news/ai-sandbox-bench-regions-provider-comparison.md",
    keywords: [
      "AI Sandbox Bench",
      "cloud sandbox benchmark",
      "Boat Upstash Ephemeral Box",
      "agent sandbox latency",
      "sandbox regional comparison"
    ],
    minutes: 4,
    reference: {
      label: "OpenCore — AI Sandbox Bench",
      href: "https://aisandboxbench.com/"
    }
  },
  {
    slug: "jakub-krehel-teardown-technical-illustration-skill",
    date: "2026-10-27",
    title: "Jakub Krehel’s teardown skill makes editable technical illustrations",
    summary: "Jakub Krehel’s teardown skill builds configurable technical drawings. An isometric teardown example shows how its editable parts, assembled views and SVG exports fit documentation.",
    kind: "shipped",
    document: "/news/jakub-krehel-teardown-technical-illustration-skill.md",
    keywords: [
      "Jakub Krehel teardown",
      "technical illustration agent skill",
      "exploded view SVG",
      "teardown skill MIT",
      "editable technical drawings"
    ],
    minutes: 2.5,
    reference: {
      label: "Jakub Krehel — Skills and examples",
      href: "https://jakub.kr/skills"
    }
  },
  {
    slug: "asonix-app-store-keywords-ai-visibility",
    date: "2026-10-27",
    title: "Asonix combines App Store keyword research with ChatGPT visibility",
    summary: "Guilherme Rizzo’s Asonix brings App Store search data and weekly ChatGPT recommendation checks together, covering two routes through which users discover apps.",
    kind: "shipped",
    document: "/news/asonix-app-store-keywords-ai-visibility.md",
    keywords: [
      "Asonix",
      "App Store optimization",
      "ASO keyword research",
      "Asonix AI visibility",
      "Guilherme Rizzo"
    ],
    minutes: 1.5,
    reference: {
      label: "Asonix — Features and data sources",
      href: "https://asonix.io/"
    }
  },
  {
    slug: "ascii-animation-web-design",
    date: "2026-10-27",
    title: "AI-assisted ASCII animation is finding a place on the web",
    summary: "Recent ASCII experiments turn creatures and scenes into live web animations. How character-based rendering works, and how AI tools are helping people build it.",
    kind: "reading",
    document: "/news/ascii-animation-web-design.md",
    keywords: [
      "ASCII art web design trend",
      "ASCII web design",
      "dither interface design",
      "AI assisted ASCII art",
      "ascii.rest",
      "Asciify",
      "ASCII animation component",
      "ASCII bird animation"
    ],
    minutes: 3,
    reference: {
      label: "ASCII art — Recent examples and rendering tools",
      href: "https://asciify.org/"
    }
  },
  {
    slug: "anthropic-open-weight-models-security-timeline",
    date: "2026-10-24",
    title: "Anthropic and open-weight AI: why competition keeps becoming a security debate",
    summary: "From DeepSeek to GLM, a timeline of Anthropic's distillation allegations, security warnings and policy advocacy—and how they frame open-weight competition.",
    kind: "take",
    document: "/news/anthropic-open-weight-models-security-timeline.md",
    keywords: ["Anthropic open-weight models", "Dario Amodei DeepSeek", "AI distillation allegations", "GLM-5.3 security", "Qwen distillation", "Kimi open weights"],
    minutes: 5,
    reference: {label: "Anthropic — Position on open-weight models", href: "https://www.anthropic.com/news/position-open-weights-models"},
  },

  {
    slug: "hatchzip-in-place-archive-extraction",
    date: "2026-10-24",
    title: "How Hatchzip saves disk space when extracting ZIP and 7z files",
    summary: "Hatchzip reclaims archive space as files are extracted. Its reported benchmarks, shared Rust engine and crash-recovery design explain the gains and limits.",
    kind: "shipped",
    document: "/news/hatchzip-in-place-archive-extraction.md",
    keywords: ["Hatchzip", "extract archive without enough disk space", "in-place archive extraction", "Hatchzip benchmark", "ZIP 7z extraction", "Hatchzip architecture"],
    minutes: 2,
    reference: {label: "Hatchzip — source, design and reported benchmarks", href: "https://github.com/xevrion/hatchzip"},
  },

  {
    slug: "kimi-k3-1-pro-frontier-model-comparison",
    date: "2026-10-24",
    title: "Kimi K3.1 Pro launches: specs and comparison with frontier AI models",
    summary: "Kimi K3.1 Pro brings 2.8T total and 104B active parameters. Compare its launch benchmarks with Opus 5.5, GPT-6 Astra and other peers, plus pricing and weight availability.",
    kind: "shipped",
    document: "/news/kimi-k3-1-pro-frontier-model-comparison.md",
    keywords: ["Kimi K3.1 Pro", "Kimi K3.1 benchmarks", "Kimi vs Claude Opus 5.5", "Kimi vs GPT-6 Astra", "Kimi active parameters", "Kimi open weights release", "Kimi API pricing"],
    minutes: 4,
    reference: {label: "Moonshot — Kimi K3.1 Pro launch and evaluation notes", href: "https://www.kimi.ai/blog/kimi-k3-1-pro"},
  },

  {
    slug: "abliterated-models-origin-refusals-use-cases",
    date: "2026-10-24",
    title: "Abliterated models: what they change, origins and use cases",
    summary: "Abliterated models edit existing AI weights to reduce refusals. Where the technique began, what the original may decline, practical uses and the capability trade-offs.",
    kind: "explainer",
    document: "/news/abliterated-models-origin-refusals-use-cases.md",
    keywords: ["abliterated models", "what is abliteration", "abliteration origin", "abliterated vs uncensored models", "AI refusal removal", "DeepSeek abliterated", "abliteration use cases"],
    minutes: 3,
    reference: {label: "Arditi et al. — Refusal in Language Models Is Mediated by a Single Direction", href: "https://arxiv.org/abs/2406.11717"},
  },

  {
    slug: "clickbench-removes-pgrust-benchmark-dispute",
    date: "2026-10-24",
    title: "ClickBench removes pgrust over benchmark cheating allegations",
    summary: "ClickBench removed pgrust over query-specific code and caching. Its creator disputes the findings and has submitted a public v0.4-beta with documented cache controls.",
    kind: "infra",
    document: "/news/clickbench-removes-pgrust-benchmark-dispute.md",
    keywords: ["ClickBench pgrust removal", "pgrust benchmark cheating allegations", "pgrust v0.4-preview", "database benchmark caching", "pgrust v0.4-beta", "PostgreSQL Rust rewrite"],
    minutes: 4,
    reference: {label: "ClickBench — pgrust removal PR #2165", href: "https://github.com/ClickHouse/ClickBench/pull/2165"},
  },

  {
    slug: "deepseek-fireworks-deepinfer-faster-inference",
    date: "2026-10-23",
    title: "Fireworks Ultra-fast and DeepSeek: what faster inference buys a coding agent",
    summary: "Fireworks now serves DeepSeek V4.1 Flash on Ultra-fast. Its coding benchmark and token prices put the gains from faster inference in context alongside Meta and DeepInfer.",
    kind: "infra",
    document: "/news/deepseek-fireworks-deepinfer-faster-inference.md",
    keywords: ["faster AI inference", "Muse Spark Open Kernel Challenge", "Meta Paradigm 100000 prize", "Helion GPU kernels", "Fireworks Ultrafast", "DeepSeek V4.1 Flash 1017", "Claude Opus 5.5 speed", "DeepInfer speculative decoding"],
    minutes: 4,
    reference: {label: "Fireworks — Ultra-fast availability and pricing", href: "https://fireworks.ai/blog/ultra-fast-now-generally-available"},
  },

  {
    slug: "php-critical-rce-october-2026",
    date: "2026-10-22",
    title: "PHP2Shell: PHP RCE flaws, request flow and patched versions",
    summary: "How PHP2Shell reaches startup and cleanup, why Apache and PHP-FPM differ, and which PHP versions fix CVE-2026-109618 and CVE-2026-109619.",
    kind: "infra",
    document: "/news/php-critical-rce-october-2026.md",
    keywords: ["PHP2Shell", "CVE-2026-109618", "CVE-2026-109619", "PHP remote code execution", "Apache mod_php vulnerability", "PHP-FPM security update", "PHP patched versions"],
    minutes: 4,
    reference: {label: "PHP — October 2026 security advisory", href: "https://www.php.net/archive/2026.php#2026-10-21-5"},
  },

  {
    slug: "railway-environment-variables-security-breach",
    date: "2026-10-22",
    title: "Railway breach puts customer environment variable secrets at risk",
    summary: "Railway says an intruder may have decrypted some customer variables. What the exposure could reach, why rotating provider credentials matters, and what Railway reset.",
    kind: "infra",
    document: "/news/railway-environment-variables-security-breach.md",
    keywords: ["Railway security breach October 2026", "Railway environment variables exposure", "Railway API key rotation", "Railway customer secrets", "Railway GitHub token reset"],
    minutes: 4,
    reference: {label: "Railway — October 21 security disclosure", href: "https://blog.railway.com/p/security-disclosure-wednesday-october-21st"},
  },

  {
    slug: "pingcap-tidb-cloud-security-breach",
    date: "2026-10-21",
    title: "PingCAP breach exposes TiDB Cloud records and SQL editor history",
    summary: "Stolen service-account credentials exposed PingCAP customer records and source code. What SQL history reveals, what remains uncertain, and what TiDB Cloud users should check.",
    kind: "infra",
    document: "/news/pingcap-tidb-cloud-security-breach.md",
    keywords: ["PingCAP data breach", "TiDB Cloud security incident", "SQL editor history exposure", "stolen service account credentials", "TiDB Cloud API key rotation"],
    minutes: 3,
    reference: {label: "PingCAP — October 2026 security incident report", href: "https://www.pingcap.com/trust-hub/security/security-update-october-2026/"},
  },

  {
    slug: "emudhra-weak-certificate-signing-keys",
    date: "2026-10-21",
    title: "eMudhra certificate compromise: how a signing key became the number 4",
    summary: "From a domain to a trusted HTTPS website: how eMudhra’s weak signing keys enabled forged certificates, why Firefox blocked them, and what the failure means for users.",
    kind: "infra",
    document: "/news/emudhra-weak-certificate-signing-keys.md",
    keywords: ["eMudhra certificate compromise", "eMudhra weak private keys", "P-384 key generation", "intermediate CA signing keys", "TLS certificate trust"],
    minutes: 6,
    reference: {label: "Mozilla — eMudhra intermediate certificate incident", href: "https://bugzilla.mozilla.org/show_bug.cgi?id=2083449"},
  },

  {
    slug: "cloudtoid-interprocess-shared-memory-ipc",
    date: "2026-10-21",
    title: "Cloudtoid Interprocess v3 connects local apps without a message broker",
    summary: "Cloudtoid Interprocess v3 links local applications through shared memory. How it removes the broker, connects six language families and handles temporary work.",
    kind: "infra",
    document: "/news/cloudtoid-interprocess-shared-memory-ipc.md",
    keywords: ["Cloudtoid Interprocess", "shared-memory IPC", "Rust Python interprocess communication", "cross-language message queue", "brokerless messaging", "message broker vs shared memory", "Cloudtoid v3 benchmark"],
    minutes: 5,
    reference: {label: "Cloudtoid — Interprocess documentation and benchmarks", href: "https://github.com/cloudtoid/interprocess"},
  },

  {
    slug: "mcp-discovery-apm-torchneuron-ai-tooling",
    date: "2026-10-20",
    title: "Today in AI: TorchNeuron, Clairic, APM and MCP discovery",
    summary: "AI developer roundup: PyTorch on AWS Trainium with TorchNeuron, Cloudflare Clairic extraction, Microsoft APM agent setup, and Google Cloud dynamic MCP discovery.",
    kind: "infra",
    document: "/news/mcp-discovery-apm-torchneuron-ai-tooling.md",
    keywords: ["TorchNeuron PyTorch AWS Trainium","Cloudflare Clairic extraction model","Clairic vs Clef and Jev","regression vs classification","Microsoft APM Agent Package Manager","dynamic MCP server discovery","Google Cloud Agent Registry"],
    minutes: 4,
    reference: {label: "Cloudflare — Introducing Clairic extraction models", href: "https://blog.cloudflare.com/clairic-extraction-model/"},
  },

  {
    slug: "aws-cloudflare-reinvent-booth-rivalry",
    date: "2026-10-18",
    title: "Cloudflare CEO says AWS cancelled its re:Invent 2026 booth",
    summary: "Cloudflare's reported re:Invent 2026 booth cancellation brings its AWS rivalry into focus, as both platforms compete to help developers build and deploy applications faster.",
    kind: "infra",
    document: "/news/aws-cloudflare-reinvent-booth-rivalry.md",
    keywords: ["Cloudflare re:Invent 2026", "AWS Cloudflare booth cancellation", "Cloudflare vs AWS", "Cloudflare Workers", "AWS Lambda Web Functions"],
    minutes: 4,
    reference: {label: "Matthew Prince — re:Invent booth cancellation post", href: "https://x.com/eastdakota/status/2111209566499184883"},
  },

  {
    slug: "opencode-console-breach-api-keys",
    date: "2026-10-18",
    title: "OpenCode Console breach: how exposed API keys became AI bills",
    summary: "How access to a retiring OpenCode Console system put provider keys at risk, why copied keys can create unauthorized AI bills, and what the distillation claim establishes.",
    kind: "infra",
    document: "/news/opencode-console-breach-api-keys.md",
    keywords: ["OpenCode Console breach", "OpenCode API key exposure", "AI provider credential theft", "distillation attack", "API key rotation"],
    minutes: 5,
    reference: {label: "OpenCode provider credential documentation", href: "https://opencode.ai/v2/docs/console/providers/"},
  },

  {
    slug: "perplexity-space-firecracker-agent-sandboxes",
    date: "2026-10-16",
    title: "Perplexity SPACE: How Firecracker sandboxes isolate AI agents",
    summary: "Inside Perplexity's agent sandbox: how Firecracker isolation, external credentials and session checks limit what generated code can reach.",
    kind: "infra",
    document: "/news/perplexity-space-firecracker-agent-sandboxes.md",
    keywords: ["Perplexity SPACE architecture", "Firecracker AI agent sandboxes", "microVM isolation", "agent credential isolation", "sandbox control plane", "Perplexity Computer"],
    minutes: 4,
    reference: {label: "Perplexity — Secure Sandboxes for Agents", href: "https://www.perplexity.ai/hub/blog/secure-sandboxes-for-agents"},
  },

  {
    slug: "urban-vpn-ai-chat-harvesting",
    date: "2026-10-12",
    title: "Urban VPN AI chat collection: what happens and how it works",
    summary: "What Koi reported happens with the affected Urban VPN browser extension installed, how it copies AI chats, and what Urban VPN disputes.",
    kind: "infra",
    document: "/news/urban-vpn-ai-chat-harvesting.md",
    keywords: ["Urban VPN AI chat harvesting", "ChatGPT conversation privacy", "browser extension data collection", "BiScience", "Urban VPN browser extension"],
    minutes: 2,
    reference: {label: "Koi investigation — preserved by the AI Incident Database", href: "https://incidentdatabase.ai/reports/6825/"},
  },


  {
    slug: "aws-lambda-web-functions",
    date: "2026-10-13",
    title: "AWS Lambda Web Functions: Simpler Deployment, SSR and Active CPU Pricing",
    summary: "AWS Lambda Web Functions brings standard Node.js servers to Lambda. Explore framework support, SSR, CloudFront, pricing, regional performance and the rapid deployment ecosystem question.",
    kind: "infra",
    document: "/news/aws-lambda-web-functions.md",
    keywords: ["AWS Lambda Web Functions", "Lambda Web Functions pricing", "Node.js 24", "Next.js on Lambda", "CloudFront SSR", "Lambda concurrency", "active CPU billing", "Cloudflare Workers"],
    minutes: 4,
    reference: {label: "AWS — Lambda Web Functions announcement", href: "https://aws.amazon.com/blogs/aws/announcing-aws-lambda-web-functions-for-fast-consistent-web-app-performance-anywhere/"},
  },

  {
    slug: "malicious-ai-routers-agent-supply-chain",
    date: "2026-10-12",
    title: "Unverified AI routers: credential leaks and pip install tampering",
    summary: "How AI routers see requests, retain conversations and leak credentials—and where a changed pip install command can turn a reply into an unsafe action.",
    kind: "infra",
    document: "/news/malicious-ai-routers-agent-supply-chain.md",
    keywords: ["unverified AI routers", "AI router credential leaks", "pip install package substitution", "LLM supply chain attacks", "Your Agent Is Mine", "AI agent tool call tampering"],
    minutes: 5,
    reference: {label: "Your Agent Is Mine — research paper", href: "https://arxiv.org/abs/2604.08407"},
  },

  {
    slug: "rea-rust-app-clones-ai-reverse-engineering",
    date: "2026-10-12",
    title: "Reverse Engineer Anything (REA) and ArtCraft’s Rust apps",
    summary: "REA helps coding agents study software behavior. ArtCraft’s Rust alternatives to Adobe and Office bring the questions of file compatibility and independent implementation into focus.",
    kind: "reading",
    document: "/news/rea-rust-app-clones-ai-reverse-engineering.md",
    keywords: ["REA reverse engineering", "AI reverse engineering tools", "Rust Adobe alternatives", "PhotoCraft Photoshop alternative", "ArtCraft WordCraft GridCraft DeckCraft", "clean-room software reimplementation", "Ghidra Hopper IDA"],
    minutes: 6,
    reference: {label: "REA — Reverse Engineer Anything", href: "https://github.com/morluto/rea"},
  },

  {
    slug: "anatomy-claude-code-isometric-svg-webgl",
    date: "2026-10-11",
    title: "Anatomy brings interactive SVG and 3D machine illustrations to Claude Code",
    summary: "Explore Anatomy’s actual designs in order: interactive SVG gauges, WebGL engine effects and beta 3D motion, with editable Claude Code output and engineering checks.",
    kind: "shipped",
    document: "/news/anatomy-claude-code-isometric-svg-webgl.md",
    keywords: ["Anatomy Claude Code skill", "interactive isometric illustrations", "SVG WebGL", "3D machine illustrations", "Anatomy rendering kit"],
    minutes: 2.5,
    reference: {label: "Anatomy — source and documentation", href: "https://github.com/wheresryan22/anatomy"},
  },

  {
    slug: "tamagui-3-tailwind-native-runtime",
    date: "2026-10-11",
    title: "Tamagui 3: Tailwind styling for React Native and web",
    summary: "Tamagui 3 brings Tailwind styling to React Native and web. Understand its Rust compiler, optional C++ runtime, release timeline and free Bento and Takeout kits.",
    kind: "shipped",
    document: "/news/tamagui-3-tailwind-native-runtime.md",
    keywords: ["Tamagui 3", "Tamagui Tailwind", "React Native styling", "C++ native runtime", "Rust compiler", "React Strict DOM", "Tamagui Bento", "Tamagui Takeout"],
    minutes: 2,
    reference: {label: "Tamagui — version 3 announcement", href: "https://tamagui.dev/blog/version-three"},
  },
  {
    slug: "jetbrains-mellum-2-1-coding-agents",
    date: "2026-10-09",
    title: "JetBrains Mellum2.1: open coding model, benchmarks and local use",
    summary: "JetBrains Mellum2.1 explained: repository training, 12B MoE architecture, SWE-bench results and local GGUF deployment with Ollama, including memory trade-offs.",
    kind: "shipped",
    document: "/news/jetbrains-mellum-2-1-coding-agents.md",
    keywords: ["JetBrains Mellum2.1", "Mellum2.1 coding agents", "local coding model", "12B MoE model", "Mellum2.1 GGUF", "Mellum2.1 Ollama", "SWE-bench Verified", "self-hosted AI agents"],
    minutes: 4,
    reference: {label: "JetBrains — Mellum2.1 release", href: "https://blog.jetbrains.com/ai/2026/10/mellum2-1-gets-to-work-a-fast-open-model-for-coding-agents/"},
  },
  {
    slug: "weft-ai-coding-agent-coordination",
    date: "2026-10-08",
    title: "Weft brings live coordination to AI coding agents working with Git",
    summary: "Built for Cloudflare’s Git platform competition, Weft coordinates parallel coding agents during edits. Follow its workspaces, adapters, WCP feedback loop and path to tested Git changes.",
    kind: "infra",
    document: "/news/weft-ai-coding-agent-coordination.md",
    keywords: ["Weft AI coding agents", "Weft Coordination Protocol", "WCP", "parallel coding agents", "Git merge conflicts", "Cloudflare Artifacts", "Cloudflare Durable Objects", "AI agent workspaces", "coding agent adapters"],
    minutes: 5,
    reference: {label: "Weft — live agent coordination", href: "https://github.com/celador/weft"},
  },
  {
    slug: "microsoft-surface-laptop-ultra-windows-hybrid-ai",
    date: "2026-10-08",
    title: "Surface Laptop Ultra and Windows AI: Microsoft’s October 2026 launch",
    summary: "Microsoft’s October 2026 launch explained: Surface Laptop Ultra pricing, local AI models, Copilot integration, Windows Search updates and release dates.",
    kind: "infra",
    document: "/news/microsoft-surface-laptop-ultra-windows-hybrid-ai.md",
    keywords: ["Microsoft October 2026 launch", "Surface Laptop Ultra price and release date", "Windows 11 AI features", "NVIDIA RTX Spark", "Microsoft Copilot local AI", "MAI Code 1.1 Flash", "Windows Search update", "Microsoft Execution Containers"],
    minutes: 9,
    reference: {label: "Microsoft — Windows and Surface October 2026 launch", href: "https://news.microsoft.com/windows-surface-october-2026-news/"},
  },
  {
    slug: "github-copilot-local-model-routing-hydrafusion",
    date: "2026-10-08",
    title: "GitHub Copilot local AI models: BYOK now, automatic cloud routing next",
    summary: "Copilot already supports local models and BYOK. Explore provider setup, offline mode and telemetry, then the planned local/cloud routing and HydraFusion’s role in saving AI credits.",
    kind: "reading",
    document: "/news/github-copilot-local-model-routing-hydrafusion.md",
    keywords: ["GitHub Copilot local models", "Copilot BYOK", "Copilot local cloud routing", "HydraFusion", "Copilot CLI offline mode", "Copilot AI credits"],
    minutes: 3,
    reference: {label: "Microsoft — Local models and sandboxed tools in Copilot", href: "https://commandline.microsoft.com/local-models-sandboxed-tools-github-windows/"},
  },
  {
    slug: "aws-strands-box-ai-agent-sandbox",
    date: "2026-10-08",
    title: "AWS Strands Box adds policy controls to AI agent sandboxing",
    summary: "AWS Strands Box combines macOS isolation with Dogwood rules for files, tools and network requests. See how it controls action sequences and keeps API secrets outside agents.",
    kind: "infra",
    document: "/news/aws-strands-box-ai-agent-sandbox.md",
    keywords: ["AWS Strands Box", "AI agent sandboxing", "Dogwood policy language", "macOS Seatbelt sandbox", "AI agent security", "AI agent credential injection"],
    minutes: 2,
    reference: {label: "AWS — Introducing Strands Box", href: "https://aws.amazon.com/blogs/opensource/introducing-strands-box-ai-agent-sandboxes-powered-by-dogwood/"},
  },
  {
    slug: "github-git-infrastructure-agent-scale",
    date: "2026-10-07",
    title: "GitHub redesigns Git storage as AI agents push write demand higher",
    summary: "GitHub explains its read-replica bottleneck and planned storage redesign for agent-scale development.",
    kind: "infra",
    document: "/news/github-git-infrastructure-agent-scale.md",
    keywords: ["GitHub Git infrastructure", "agent-scale development", "Spokes read replicas", "Git write throughput", "Azure Blob Storage"],
    minutes: 2,
    reference: {label: "GitHub Engineering — Git infrastructure for agent-scale development", href: "https://github.blog/engineering/architecture-optimization/building-git-infrastructure-for-agent-scale-development/"},
  },
  {
    slug: "beam-embeddinggemma-2-flow-1",
    date: "2026-10-07",
    title: "Reflection Beam, EmbeddingGemma 2 and flow-1: Features and Release Status",
    summary: "Beam’s open-weight preview, EmbeddingGemma 2’s local multimodal search and flow-1’s agent debugging: release status, capabilities, memory requirements and reported costs.",
    kind: "reading",
    document: "/news/beam-embeddinggemma-2-flow-1.md",
    keywords: ["Reflection Beam", "Beam open-weight model", "EmbeddingGemma 2", "multimodal embeddings", "on-device semantic search", "Laminar flow-1", "AI agent trace analysis"],
    minutes: 6,
    reference: {label: "Reflection — Introducing Beam", href: "https://reflection.company/blog/introducing-beam"},
  },
  {
    slug: "mistral-large-4-le-chonk-preview",
    date: "2026-10-06",
    title: "Mistral Large 4 ‘Le Chonk’: API preview and open-weight plans",
    summary: "Mistral Large 4 ‘Le Chonk’ enters API preview with open weights planned for October. Explore its MoE design, multimodal capabilities and sovereign AI focus.",
    kind: "reading",
    document: "/news/mistral-large-4-le-chonk-preview.md",
    keywords: ["Mistral Large 4", "Le Chonk", "Mistral Large 4 preview", "open-weight AI", "sovereign AI", "mixture-of-experts model"],
    minutes: 3,
    reference: {label: "Mistral — Introducing Mistral Large 4", href: "https://mistral.ai/news/mistral-large-4/"},
  },
  {
    slug: "google-fervo-geothermal-396mw",
    date: "2026-10-06",
    title: "Google’s Fervo geothermal deal tackles AI’s data center power problem",
    summary: "Google’s Fervo geothermal deal targets reliable power for AI data centers. Oracle’s power-delay concerns show why contracts alone cannot deliver capacity.",
    kind: "infra",
    document: "/news/google-fervo-geothermal-396mw.md",
    keywords: ["Google Fervo geothermal deal", "AI data center power demand", "Cape Station Utah", "geothermal data center electricity", "Oracle Project Jupiter power delays", "Google carbon-free energy"],
    minutes: 4,
    figures: [
      {label: "Google agreement", value: "396", unit: "MW contracted"},
      {label: "First unit online", value: "33", unit: "MW net power"},
    ],
    reference: {label: "Fervo Energy — Google power purchase agreement", href: "https://fervoenergy.com/fervo-energy-and-google-sign-396-mw-ppa/"},
  },
  {
    slug: "yarrtube-self-hosted-youtube-no-recommendations",
    date: "2026-10-06",
    title: "Yarrtube syncs YouTube channels to a self-hosted library",
    summary: "Yarrtube mirrors selected YouTube channels to a home server. Retention settings, favorites and Plex watch-state sync give a household control over what stays in its library.",
    kind: "reading",
    document: "/news/yarrtube-self-hosted-youtube-no-recommendations.md",
    keywords: ["Yarrtube", "self-hosted YouTube", "YouTube recommendation algorithm", "YouTube playlist downloader", "Rust media server", "YouTube NAS"],
    minutes: 2,
    reference: {label: "Yarrtube — project and source", href: "https://github.com/sergigp/yarrtube"},
  },
  {
    slug: "angular-native-mobile-apps",
    date: "2026-10-06",
    title: "Angular Native brings native iOS and Android apps to Angular",
    summary: "Angular Native uses React Native Fabric to render iOS and Android controls from Angular templates. See what carries over from the web and how to try it with Expo.",
    kind: "reading",
    document: "/news/angular-native-mobile-apps.md",
    keywords: ["Angular Native", "Angular mobile app development", "Angular iOS Android apps", "React Native Fabric", "Angular Expo", "Angular Native vs Capacitor", "Angular NativeScript"],
    minutes: 3,
    reference: {label: "Angular Native — source and documentation", href: "https://github.com/coralogix/ng-native"},
  },
  {
    slug: "aleph-alpha-kolibri-open-weight-model",
    date: "2026-10-06",
    title: "Aleph Alpha releases Kolibri 1: 78B open weights and 1M context",
    summary: "Kolibri 1 brings Apache 2.0 weights, German-English reasoning and up to 1M tokens of context. Here’s what its MoE design means for GPU memory and deployment.",
    kind: "reading",
    document: "/news/aleph-alpha-kolibri-open-weight-model.md",
    keywords: ["Aleph Alpha Kolibri 1", "Kolibri open weights", "Kolibri MoE architecture", "Kolibri context window", "Kolibri GPU requirements", "German English language model", "Apache 2.0"],
    minutes: 3,
    reference: {label: "Aleph Alpha — Kolibri announcement", href: "https://aleph-alpha.com/en/blog/kolibri-has-landed-a-sovereign-open-weight-model/"},
  },
  {
    slug: "gitlab-unauthenticated-rate-limits",
    date: "2026-10-05",
    title: "GitLab.com limits unauthenticated requests to 60 per hour from October 19",
    summary: "GitLab.com cuts unauthenticated requests to 60 per hour per IP on October 19, 2026. See the new tier limits, the October brownouts, and how to prepare scripts and CI jobs.",
    kind: "infra",
    document: "/news/gitlab-unauthenticated-rate-limits.md",
    keywords: ["GitLab.com rate limits", "GitLab unauthenticated rate limit", "GitLab 429 Retry-After", "GitLab rate limit brownout", "GitLab CI job token", "GitLab API rate limits 2026"],
    minutes: 2,
    figures: [
      {label: "Unauthenticated", value: "60", unit: "requests per hour, per IP"},
      {label: "Free, authenticated", value: "5,000", unit: "requests per hour"},
      {label: "Enforced from", value: "Oct 19", unit: "2026"},
    ],
    reference: {label: "GitLab — Rate limits on GitLab.com are changing", href: "https://about.gitlab.com/blog/rate-limit-change-2026/"},
  },
  {
    slug: "claude-code-mods-typescript",
    date: "2026-10-05",
    title: "Claude Code mods: TypeScript plugins for prompts, tool calls and UI",
    summary: "Claude Code mods are TypeScript plugins that rewrite prompts, guard tool calls and draw panes. Learn how they work, how they differ from hooks, and their risks.",
    kind: "reading",
    document: "/news/claude-code-mods-typescript.md",
    keywords: ["Claude Code mods", "Claude Code plugins", "Claude Code mods vs hooks", "Claude Code TypeScript hooks", "customize Claude Code", "Claude Code /diff mod", "Claude Code mod security"],
    minutes: 4,
    figures: [
      {label: "Released", value: "Oct 1", unit: "2026"},
      {label: "Minimum version", value: "v2.1.287"},
      {label: "Runs in", value: "CLI", unit: "and Claude Code Desktop"},
    ],
    reference: {label: "Claude — Customize Claude Code with mods in TypeScript", href: "https://claude.com/blog/claude-code-mods"},
  },
  {
    slug: "cloudflare-artifacts-next-git-platform",
    date: "2026-10-03",
    title: "Cloudflare opens Artifacts beta for GitHub alternatives built around AI agents",
    summary: "Cloudflare Artifacts enters open beta with Git repository automation and Workers deployment. How it supports AI agents and the contest to build a GitHub alternative.",
    kind: "infra",
    document: "/news/cloudflare-artifacts-next-git-platform.md",
    keywords: ["Cloudflare Artifacts open beta", "GitHub alternatives for AI agents", "Git repository automation", "Cloudflare Workers Builds", "AI coding agent collaboration", "Cloudflare Git platform competition"],
    minutes: 2,
    reference: {label: "Cloudflare — Next Git platform announcement", href: "https://blog.cloudflare.com/next-git-platform-on-cloudflare/"},
  },
  {
    slug: "cloudflare-cf-cli-wrangler-migration",
    date: "2026-10-03",
    title: "Cloudflare cf CLI 1.0: what changes for Wrangler?",
    summary: "What Cloudflare cf CLI 1.0 changes for Wrangler projects, and how its account mismatch check stops a prebuilt Worker from deploying to the wrong account.",
    kind: "infra",
    document: "/news/cloudflare-cf-cli-wrangler-migration.md",
    keywords: ["Cloudflare cf CLI 1.0", "cf vs Wrangler", "Wrangler migration", "Cloudflare Worker deployment", "CLOUDFLARE_ACCOUNT_ID", "cloudflare.config.ts"],
    minutes: 3,
    reference: {label: "Cloudflare CLI 1.0 release notes", href: "https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/"},
  },
  {
    slug: "github-copilot-computer-use",
    date: "2026-10-03",
    title: "GitHub Copilot adds computer use for desktop apps",
    summary: "GitHub Copilot’s computer use preview automates desktop apps on macOS and Windows. Learn how it works, where it helps, and what users can control.",
    kind: "reading",
    document: "/news/github-copilot-computer-use.md",
    keywords: ["GitHub Copilot computer use", "Copilot CLI", "Copilot desktop app", "desktop app automation", "computer use public preview"],
    minutes: 2,
    reference: {label: "GitHub — Copilot computer use announcement", href: "https://github.blog/changelog/2026-10-01-github-copilot-can-now-interact-with-desktop-apps/"},
  },
  {
    slug: "pyronaut-python-micronaut-graalvm",
    date: "2026-10-03",
    title: "Pyronaut launches Python services on Micronaut and GraalVM",
    summary: "Pyronaut launches Python services on Micronaut and GraalVM. How GraalPy runs the code, Crema reuses a native base, and what the launch benchmarks show.",
    kind: "reading",
    document: "/news/pyronaut-python-micronaut-graalvm.md",
    keywords: ["Pyronaut", "GraalVM Python", "GraalPy", "Micronaut Python", "GraalVM Crema", "Python framework performance"],
    minutes: 3,
    reference: {label: "Pyronaut — Introducing Pyronaut", href: "https://pyronaut.io/2026/10/02/introducing-pyronaut/"},
  },
  {
    slug: "decision-models-openai-typesafe-cloudflare",
    date: "2026-10-02",
    title: "Why OpenAI, TypeSafe and Cloudflare are racing to make AI decide",
    summary: "Jev arrived first, OpenAI followed with Decisions API, and Cloudflare answered with open Clef models. Their launches show why AI companies are chasing fast, structured judgments inside agents.",
    kind: "reading",
    document: "/news/decision-models-openai-typesafe-cloudflare.md",
    keywords: ["AI decision models", "OpenAI Decisions API", "TypeSafe Jev", "Cloudflare Clef", "structured AI decisions", "AI agent routing"],
    minutes: 4,
    reference: {label: "Cloudflare — Introducing Clef decision models", href: "https://blog.cloudflare.com/clef-decision-models/"},
  },

  {
    slug: "google-gemini-4-argon-pricing-capabilities",
    date: "2026-10-01",
    title: "Google announces Gemini 4 Argon: capabilities, pricing and access",
    summary: "Gemini 4 Argon’s original benchmarks, output limit and pricing, with a December 15 update on the Gemini Developer API switch to Carbon.",
    kind: "reading",
    document: "/news/google-gemini-4-argon-pricing-capabilities.md",
    keywords: ["Gemini 4 Argon", "Gemini 4 Argon pricing", "Google Gemini 4", "Gemini 4 benchmarks", "Fairwind Program"],
    minutes: 3,
    reference: {label: "Google — Gemini 4 Argon announcement", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/"},
  },
  {
    slug: "instacloud-agent-native-serverless-cloud",
    date: "2026-09-30",
    title: "InstaCloud brings deployment into the AI coding agent workflow",
    summary: "InstaCloud connects AI coding agents to serverless deployment, databases, logs, and environment branching. How the workflow takes an API from code to a running service.",
    kind: "infra",
    document: "/news/instacloud-agent-native-serverless-cloud.md",
    keywords: ["InstaCloud","AI coding agent deployment","agent-native cloud","serverless cloud","InsForge"],
    minutes: 3,
    reference: {label: "InstaCloud \u2014 agent-native serverless cloud", href: "https://www.instacloud.com/"},
  },
  {
    slug: "kafgres-kafka-broker-postgres-700mbs",
    date: "2026-09-30",
    title: "Kafgres runs a Kafka-compatible broker inside PostgreSQL",
    summary: "Kafgres embeds a Kafka-compatible broker in PostgreSQL. An order-event example explains the design, its 700 MB/s benchmark, and durability and failover trade-offs.",
    kind: "infra",
    document: "/news/kafgres-kafka-broker-postgres-700mbs.md",
    keywords: ["Kafgres","Kafka broker in PostgreSQL","Postgres event streaming","Rust PostgreSQL extension","Kafka-compatible broker"],
    minutes: 3,
    reference: {label: "Kafgres \u2014 project introduction", href: "https://rynr.dev/blog/kafgres/"},
  },
  {
    slug: "phonon-2-small-local-speech-recognition",
    date: "2026-09-30",
    title: "Phonon-2 brings local English speech recognition to a 164 MB model",
    summary: "Fermion Research’s Phonon-2 compresses English speech recognition into 164 MB. Compare its word error rate with Whisper turbo and understand local transcription speed.",
    kind: "reading",
    document: "/news/phonon-2-small-local-speech-recognition.md",
    keywords: ["Phonon-2","Fermion Research","local English speech recognition","Phonon-2 vs Whisper","on-device transcription"],
    minutes: 3,
    reference: {label: "Fermion Research \u2014 Phonon-2 model card", href: "https://huggingface.co/FermionResearch/Phonon-2"},
  },
  {
    slug: "pageindex-tree-based-rag-relevance",
    date: "2026-09-29",
    title: "PageIndex vs Vector RAG: How Tree Search Finds Relevant Pages",
    summary: "How does PageIndex find the right page? A developer handbook example explains tree-based indexing, vector RAG, and the difference between similarity and relevance.",
    kind: "explainer",
    document: "/news/pageindex-tree-based-rag-relevance.md",
    keywords: ["PageIndex vs vector RAG", "tree-based indexing", "document retrieval", "hierarchical search", "semantic search", "vector database", "retrieval-augmented generation"],
    minutes: 4,
    reference: {label: "VectifyAI — PageIndex on GitHub", href: "https://github.com/VectifyAI/PageIndex"},
  },
  {
    slug: "anthropic-contextual-retrieval-rag",
    date: "2026-09-28",
    title: "Why RAG Misses the Right Passage: Anthropic’s Contextual Retrieval",
    summary: "A store’s return policy shows how document chunks lose context, why semantic search can miss the right answer, and how Anthropic’s Contextual Retrieval helps.",
    kind: "explainer",
    document: "/news/anthropic-contextual-retrieval-rag.md",
    keywords: ["Anthropic Contextual Retrieval", "RAG chunking", "contextual embeddings", "semantic search", "contextual BM25", "reranking", "retrieval failure rate"],
    minutes: 4,
    reference: {label: "Anthropic Engineering — Introducing Contextual Retrieval", href: "https://www.anthropic.com/engineering/contextual-retrieval"},
  },
  {
    slug: "antiburn-coding-agent-token-usage",
    date: "2026-09-28",
    title: "AntiBurn shows where AI coding agents spend their tokens",
    summary: "AntiBurn tracks token use in Claude Code, Codex, and other coding agents. See how its session findings can guide costs, context, and when to stop retrying.",
    kind: "reading",
    document: "/news/antiburn-coding-agent-token-usage.md",
    keywords: ["AntiBurn", "coding agent token usage", "agent context window", "Claude Code token cost", "Codex session analysis"],
    minutes: 3,
    reference: {label: "AntiBurn — product and documentation", href: "https://antiburn.com/docs/"},
  },
  {
    slug: "openscience-ai-research-workbench-stable",
    date: "2026-09-28",
    title: "OpenScience exits beta: an AI workbench for scientific research",
    summary: "OpenScience exits beta with an open-source AI research workbench for literature, data analysis, experiments, and reports. See who it serves and how researchers can check its work.",
    kind: "reading",
    document: "/news/openscience-ai-research-workbench-stable.md",
    keywords: ["OpenScience AI workbench", "scientific research agent", "open-source research tools", "reproducible research", "Synthetic Sciences"],
    minutes: 2,
    reference: {label: "Synthetic Sciences — OpenScience project", href: "https://github.com/synthetic-sciences/openscience"},
  },
  {
    slug: "hacktron-meta-heic-image-bounty",
    date: "2026-09-28",
    title: "Hacktron researcher reports $115,000 Meta bounty for HEIC image flaw",
    summary: "Harsh Jaiswal reportedly earned $115,000 from Meta for a HEIC image flaw. Hacktron’s earlier OpenAI case shows how image decoding and a login flaw widened the risk.",
    kind: "reading",
    document: "/news/hacktron-meta-heic-image-bounty.md",
    keywords: ["Hacktron Meta bounty", "HEIC image vulnerability", "libheif security", "image upload security", "Harsh Jaiswal", "HEIF Heist"],
    minutes: 4,
    reference: {label: "OfficeChai — report on Harsh Jaiswal’s Meta bounty", href: "https://officechai.com/stories/harsh-jaiswal-gets-100000-bug-bounty-from-meta-for-finding-similar-exploits-as-the-openai-hack/"},
  },
  {
    slug: "jevgrep-jev-agent-code-search",
    date: "2026-09-27",
    title: "Jevgrep targets coding agent costs with smarter code search",
    summary: "Jevgrep uses TypeSafe AI's Jev to find relevant code before an agent reads it. See how it works, three quick uses, and what its cost benchmark shows.",
    kind: "reading",
    document: "/news/jevgrep-jev-agent-code-search.md",
    keywords: ["Jevgrep", "TypeSafe AI Jev", "coding agent code search", "agent token usage", "semantic code retrieval", "SWE-bench cost"],
    minutes: 5,
    reference: {label: "dzhng/jevgrep — documentation and source", href: "https://github.com/dzhng/jevgrep"},
  },
  {
    slug: "microsoft-titan-unsigned-jwt-analytics",
    date: "2026-09-27",
    title: "Microsoft Titan flaw let a researcher pose as an admin",
    summary: "A missing token signature check let researcher Faav query Microsoft’s Titan databases. Here is what he accessed and what the 17.3 trillion row estimate means.",
    kind: "reading",
    document: "/news/microsoft-titan-unsigned-jwt-analytics.md",
    keywords: ["Microsoft Titan API", "unsigned JWT", "JWT signature validation", "Faav Microsoft vulnerability", "17 trillion Microsoft records", "Bing analytics security"],
    minutes: 2,
    reference: {label: "Faav — How I Could've Accessed 17 Trillion Microsoft Records", href: "https://blog.faav.net/how-i-couldve-accessed-17-trillion-microsoft-records"},
  },
  {
    slug: "prek-rust-pre-commit-hooks",
    date: "2026-09-27",
    title: "prek: an open-source pre-commit alternative built in Rust",
    summary: "prek runs existing pre-commit hooks with a Rust runner, shared toolchains, and monorepo support, reducing setup without rewriting hook configurations.",
    kind: "reading",
    document: "/news/prek-rust-pre-commit-hooks.md",
    keywords: ["prek", "pre-commit alternative", "Rust Git hook manager", "pre-commit hooks", "monorepo workspace", "uv Python environments"],
    minutes: 2,
    reference: {label: "prek — open-source project and documentation", href: "https://github.com/j178/prek"},
  },
  {
    slug: "github-copilot-runtime-rust-migration",
    date: "2026-09-26",
    title: "GitHub moves Copilot’s agent runtime from TypeScript to Rust",
    summary: "GitHub ported Copilot’s shared agent runtime to Rust so SDK clients can embed it directly. An incremental migration removed Node startup and process overhead, with large gains in GitHub’s local benchmark.",
    kind: "infra",
    document: "/news/github-copilot-runtime-rust-migration.md",
    keywords: ["GitHub Copilot Rust runtime", "Copilot agent runtime migration", "TypeScript to Rust", "GitHub Copilot SDK", "in-process FFI", "agent runtime performance"],
    minutes: 2,
    reference: {label: "GitHub Engineering — Migrating the GitHub Copilot runtime to Rust, using Copilot", href: "https://github.blog/ai-and-ml/generative-ai/migrating-the-github-copilot-runtime-to-rust-using-copilot/"},
  },
  {
    slug: "homa-protocol-tcp-datacenter-ai-latency",
    date: "2026-09-26",
    title: "Homa revisits TCP’s place in the datacenter as AI waits on tiny messages",
    summary: "Stanford’s Homa protocol gives short datacenter messages a faster path than TCP in measured tests. Here is how its receiver-led design works, why AI services might care, and what the benchmarks do not promise.",
    kind: "infra",
    document: "/news/homa-protocol-tcp-datacenter-ai-latency.md",
    keywords: ["Homa protocol", "Homa vs TCP", "datacenter network latency", "Stanford Homa", "AI inference networking", "receiver-driven transport", "RPC tail latency"],
    minutes: 3,
    reference: {label: "USENIX — A Linux Kernel Implementation of the Homa Transport Protocol", href: "https://www.usenix.org/conference/atc21/presentation/ousterhout"},
  },
  {
    slug: "microsoft-copilot-home-code-autopilot",
    date: "2026-09-25",
    title: "Microsoft Copilot adds Code and Autopilot to turn work requests into finished tasks",
    summary: "Microsoft is bringing Chat, Cowork, app building, and a persistent agent into one Copilot experience. Home and Code are headed to Frontier, while Autopilot enters private preview.",
    kind: "reading",
    document: "/news/microsoft-copilot-home-code-autopilot.md",
    keywords: ["Microsoft Copilot Home", "Microsoft Copilot Code", "Microsoft Copilot Autopilot", "Copilot Managed Runtime", "Microsoft 365 Copilot agents", "Copilot Frontier program"],
    minutes: 2,
    reference: {label: "Microsoft — Introducing the new Copilot with Home, Code and Autopilot", href: "https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/"},
  },
  {
    slug: "docker-sandbox-kit-aws-lambda-microvms-agent-coding",
    date: "2026-09-25",
    title: "Docker Sandbox Kit and AWS Lambda MicroVMs make private AI coding agents more practical",
    summary: "Docker's open agent kit format and AWS's isolated MicroVMs point toward a future where organizations package, run, and govern coding agents on their own terms. Here is what they solve—and what they don't.",
    kind: "infra",
    document: "/news/docker-sandbox-kit-aws-lambda-microvms-agent-coding.md",
    keywords: ["Docker Sandbox Kit Spec", "AWS Lambda MicroVMs", "AI coding agent sandbox", "private coding agents", "agentic development", "agent permissions", "Firecracker microVM"],
    minutes: 5,
    reference: {label: "Docker — Sandbox Kit Spec announcement", href: "https://www.docker.com/blog/docker-sandbox-kit-spec-cncf/"},
  },
  {
    slug: "claude-opus-5-5-cost-coding",
    date: "2026-09-25",
    title: "Claude Opus 5.5 gets cheaper as Claude Code adds cloud-session credits",
    summary: "Anthropic says Claude Opus 5.5 costs about 40% less on typical work, while existing Pro and Max subscribers can claim $100 or $250 for Claude Code cloud sessions by October 7.",
    kind: "reading",
    document: "/news/claude-opus-5-5-cost-coding.md",
    keywords: ["Claude Opus 5.5", "Claude Opus 5.5 pricing", "Claude Code cloud sessions", "Claude Code free credit", "Claude Code claim-credit", "Claude Pro credit", "Claude Max credit", "AI coding agents", "code-generated animation"],
    minutes: 4,
    figures: [
      {label: "Typical workload cost", value: "40% less"},
      {label: "Input / output", value: "$4 / $20 per M"},
      {label: "Cache-read cost", value: "60% less"},
    ],
    reference: {label: "Anthropic — Introducing Claude Opus 5.5", href: "https://www.anthropic.com/claude-opus-5-5"},
  },
  {
    slug: "jev-typesafe-system-one-model",
    date: "2026-09-21",
    title: "Jev gives AI agents a fast gut check before the expensive thinking begins",
    summary: "LangChain has added Jev, TypeSafe AI’s non-generative System One model, for fast structured decisions such as model routing and tool-call risk checks inside an agent harness.",
    kind: "reading",
    document: "/news/jev-typesafe-system-one-model.md",
    keywords: ["Jev model", "TypeSafe AI", "LangChain Jev", "System One model", "AI agent harness", "agent model routing", "AI tool-call safety", "structured AI decisions"],
    minutes: 2,
    reference: {label: "LangChain — Building a Harness with Jev", href: "https://www.langchain.com/blog/building-a-harness-with-jev"},
  },
  {
    slug: "jhipster-online-infostealer-malware",
    date: "2026-09-21",
    title: "JHipster Online warns users after infostealer malware exposes credentials",
    summary: "JHipster Online says exposed credentials point to infostealer malware on affected devices, not a breach of its own database. The response shows why device cleanup matters before password rotation.",
    kind: "reading",
    document: "/news/jhipster-online-infostealer-malware.md",
    keywords: ["JHipster Online malware", "infostealer malware", "JHipster credential exposure", "browser password theft", "credential security", "device compromise", "password reset", "session invalidation"],
    minutes: 2,
    reference: {label: "JHipster Online warning shared by Julien Dubois", href: "https://gist.github.com/jdubois/19ffaf2c8a994fd8e4b5f638342269d9"},
  },
  {
    slug: "cloudflare-trycloudflare-quick-tunnel",
    date: "2026-09-20",
    title: "Cloudflare Quick Tunnels take localhost to the internet",
    summary: "Shared localhost:3000 and wondered why nobody could open it? Cloudflare Quick Tunnels give your local app a free public HTTPS link for demos and feedback.",
    kind: "reading",
    document: "/news/cloudflare-trycloudflare-quick-tunnel.md",
    keywords: ["Cloudflare Quick Tunnels", "trycloudflare.com", "cloudflared tunnel", "share localhost", "local development tunnel", "temporary public URL", "share local app online", "developer demos"],
    minutes: 2,
    reference: {label: "Cloudflare documentation — TryCloudflare", href: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/"},
  },
  {
    slug: "zcode-user-code-upload-key",
    date: "2026-09-20",
    title: "Z.ai's ZCode was caught stealing user code — silently uploading a 313MB project snapshot with a server-only key",
    summary: "Z.ai's ZCode was caught staging an encrypted 313MB workspace archive — Git history included — for upload to Alibaba cloud storage, decryptable only by a private key on Z.ai's server. Z.ai apologised and called it a bug.",
    kind: "reading",
    document: "/news/zcode-user-code-upload-key.md",
    keywords: ["Z.ai ZCode", "Zhipu ZCode upload", "AI coding tool privacy", "ZCode Git history upload", "Ferstar ZCode investigation", "Alibaba cloud upload", "AI coding assistant data collection", "developer tool telemetry"],
    minutes: 2,
    reference: {label: "Ferstar — Inside ZCode", href: "https://blog.ferstar.org/en/posts/zcode-silent-workspace-snapshot-upload/"},
  },
  {
    slug: "openbot-self-hosted-ai-coworkers",
    date: "2026-09-19",
    title: "CopilotKit OpenBot: self-hosted AI coworkers and agent controls",
    summary: "CopilotKit OpenBot is an open-source, self-hosted AI coworker template with isolated browsers, AG-UI agents, policy checks, and audit trails. It is currently alpha.",
    kind: "reading",
    document: "/news/openbot-self-hosted-ai-coworkers.md",
    keywords: ["CopilotKit OpenBot", "open-source AI coworkers", "self-hosted AI agents", "AG-UI protocol", "AI browser agents", "agent policy enforcement", "AI agent audit trails", "human-in-the-loop control"],
    minutes: 2,
    reference: {label: "CopilotKit/OpenBot on GitHub", href: "https://github.com/CopilotKit/openbot"},
  },
  {
    slug: "perplexity-cobbledb",
    date: "2026-09-20",
    title: "Perplexity CobbleDB: why AI search moved beyond DynamoDB",
    summary: "Why Perplexity replaced DynamoDB with CobbleDB: a RocksDB-backed hot store with Pillar and Lorry for batched updates and low-latency reads for AI search.",
    kind: "reading",
    document: "/news/perplexity-cobbledb.md",
    keywords: ["Perplexity CobbleDB", "CobbleDB architecture", "Perplexity DynamoDB replacement", "RocksDB MultiGet", "AI search storage", "distributed key-value store", "Pillar Lorry pipeline", "batched ingestion", "replica read latency"],
    minutes: 3,
    reference: {label: "Perplexity engineering — CobbleDB", href: "https://www.perplexity.ai/hub/blog/cobbledb-storage-infrastructure-for-ai-native-search-at-scale"},
  },
  {
    slug: "qorl-postgres-query-optimizer-rl",
    date: "2026-09-19",
    title: "A 4B open-weights model, retrained on one task, beats the Postgres query planner",
    summary: "One person, one sabbatical, $1,200: a small open-weights model retrained on a single dedicated task — planning Postgres queries — beat the planner by 1.81x. The interesting units of AI progress are getting small, specialized, and cheap.",
    kind: "reading",
    document: "/news/qorl-postgres-query-optimizer-rl.md",
    keywords: ["small specialized models", "open-weights AI", "reinforcement learning", "PostgreSQL", "AI accessibility"],
    minutes: 2,
    figures: [
      {label: "Geo mean speedup", value: "1.81x"},
      {label: "Latency reduction", value: "44.7%"},
      {label: "Training cost", value: "~$1,200"},
    ],
    reference: {label: "Rohan Bansal — QoRL write-up", href: "https://rohanbansal.com/qorl"},
  },
  {
    slug: "prismml-bonsai-2-27b",
    date: "2026-09-18",
    title: "PrismML's Bonsai 2 27B: near-lossless ternary compression at a 5.9GB footprint",
    summary: "1.76 bits per weight, 98.2% of full-precision benchmark performance at 9x smaller, 143 tokens/second on a 5090. Local inference just got interesting again.",
    kind: "reading",
    document: "/news/prismml-bonsai-2-27b.md",
    keywords: ["PrismML Bonsai 2 27B", "ternary quantization", "local AI inference"],
    minutes: 2,
    figures: [
      {label: "Retention", value: "98.2%"},
      {label: "Footprint", value: "5.9GB"},
      {label: "Throughput", value: "143 tok/s"},
    ],
    reference: {label: "PrismML announcement", href: "https://prismml.com/news/bonsai-2-27b"},
  },

];

const NEWS_INDEX_KEYWORDS = [siteIdentity.name, ...newsContent.seo.keywords] as const;

/** Orders the authored catalogue newest-first for every consumer. */
export const getNewsNotes = (): readonly NewsNote[] =>
  [...newsNotes].sort((first, second) => second.date.localeCompare(first.date));

/** Resolves the note consumed by the permalink route and loader boundary. */
export const getNewsNote = (slug: string): NewsNote | undefined =>
  newsNotes.find((note) => note.slug === slug);

/** Extracts a safe decoded slug from the canonical news detail path. */
export const getNewsSlug = (pathname: string): string => {
  const match = /^\/news\/([^/]+)\/?$/.exec(pathname);
  if (!match) {
    return "";
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return "";
  }
};

/** Formats an authored date consistently across feed and permalink metadata. */
export const formatNewsDate = (date: string, short = false): string =>
  new Intl.DateTimeFormat("en-US", {
    month: short ? "short" : "long",
    day: "numeric",
    year: short ? undefined : "numeric",
  }).format(new Date(`${date}T00:00:00`));

/** Converts a stable kind into the editorial label shown to readers. */
export const labelForNewsKind = (kind: NewsKind): string =>
  newsFilters.find((filter) => filter.value === kind)?.label ?? kind;

/** Derives index and note metadata from the same catalogue that renders the UI. */
export const getNewsSeo = (note?: NewsNote): PageSeoContent => {
  const title = note ? `${note.title} — ${siteIdentity.domain}` : newsContent.seo.title;
  const description = note?.summary ?? newsContent.seo.description;

  return {
    title,
    description,
    keywords: note ? [...note.keywords] : [...NEWS_INDEX_KEYWORDS],
    ogTitle: title,
    ogDescription: description,
  };
};

/** SEO fallback used when a news slug has no matching catalogue entry. */
export const newsNotFoundSeo: PageSeoContent = {
  title: `Note not found — ${siteIdentity.domain}`,
  description: "The requested Dispatch note could not be found.",
  keywords: NEWS_INDEX_KEYWORDS,
  ogTitle: `Note not found — ${siteIdentity.domain}`,
  ogDescription: "The requested Dispatch note could not be found.",
};

