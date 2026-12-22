# Mesm TTS shrinks browser text-to-speech to 0.74 MB

Mesm TTS can now read English text aloud in a browser with a **0.74 MB download**. The new Heart v4 voice runs locally on one CPU thread, so the page can generate speech without sending the text to a server.

Getting the voice down to that size meant replacing the software that ran it. The team had already shrunk the model to a few megabytes, but the WebAssembly runtime that came with ONNX Runtime Web still weighed **21.6 MB**.

## What fits in 0.74 MB?

[Mesm’s team explains](https://huggingface.co/mesmertech/mesm-tts#how-it-was-made) how it used coding agents to build a smaller speech engine called `pdn`. The engine takes up about 57 kB. The Heart v4 model accounts for 0.41 MB after Brotli compression.

Another 250 kB goes to the **phonemizer**. It converts written English into the sounds the model needs to produce and can work out a pronunciation for words missing from its dictionary.

That download covers one of Mesm’s ten English voices. The team distilled Heart from Kokoro’s `af_heart` voice and used Phonon for the other nine.

## Heart v3 vs v4 in the browser

In [Mesm’s single-threaded V8 benchmarks](https://huggingface.co/mesmertech/mesm-tts#benchmarks), Heart v4 generated about **1,326 seconds of speech per second** using WebAssembly relaxed SIMD. With standard SIMD128 instructions, it generated about 865 seconds.

That measures how quickly the engine can produce a long stretch of speech. For someone pressing a read-aloud button, two other timings matter more. How long does the engine take to start, and how soon can it produce the first sound?

| Voice | Download | Cold start | First audio |
| :--- | :--- | :--- | :--- |
| Heart v3 | 0.98 MB | 21.9 ms | 1.6 ms |
| Heart v4 | 0.74 MB | 17.6 ms | 1.3 ms |

Moving from v3 to v4 cuts the download by about a quarter. The difference in time to first audio is just **0.3 milliseconds**.

You can hear both versions read the same lighthouse story in the [model card’s audio samples](https://huggingface.co/mesmertech/mesm-tts#listen), or try your own text in the [browser demo](https://mesmer.tools/free-tools/tts-generator).
