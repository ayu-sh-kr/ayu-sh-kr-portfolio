# Mesm TTS fits a browser voice and its speech engine into 0.74 MB

Mesm TTS has released **Heart v4**, an English text-to-speech voice that runs in the browser. A first visit downloads **0.74 MB** of compressed files, enough to turn text into speech locally without a GPU or a call to a speech service.

The team had already shrunk the voice model to a few megabytes when it ran into a much larger download. The WebAssembly runtime it used to play the voice weighed **21.6 MB**.

## Where the bytes went

In its [account of the build](https://huggingface.co/mesmertech/mesm-tts#how-it-was-made), the team describes using coding agents to write a smaller engine called `pdn`. The new engine takes up about 57 kB. Heart v4 itself accounts for 0.41 MB after Brotli compression.

Another 250 kB goes to the **phonemizer**, the part that turns written English into a sequence of sounds. It includes rules for handling unfamiliar words, so the page can work out a pronunciation even when a word is missing from its dictionary.

The 0.74 MB figure covers one voice. Mesm offers ten English voices in all. Heart learned from Kokoro’s `af_heart` voice. The team switched to Phonon for the other nine after listening to its first attempts at expanding the cast.

## How soon is the first audio ready?

Mesm’s single-threaded V8 tests put Heart v4 at **1,326 times real time** with WebAssembly relaxed SIMD, which lets the CPU process several values in one instruction. With standard SIMD128, the same voice reached about 865 times real time.

Those figures describe how quickly the engine generates a stretch of audio. For a read-aloud button, the more useful measurements are how long the engine takes to start and when it produces the first audio.

| Voice | Compressed download | Cold start | First audio |
| :--- | :--- | :--- | :--- |
| Heart v3 | 0.98 MB | 21.9 ms | 1.6 ms |
| Heart v4 | 0.74 MB | 17.6 ms | 1.3 ms |

The [browser demo](https://mesmer.tools/free-tools/tts-generator) lets you hear all ten voices. For a closer comparison, the model card pairs Heart v3 and v4 reading the same lighthouse story, so you can listen for changes in phrasing as the download gets smaller.
