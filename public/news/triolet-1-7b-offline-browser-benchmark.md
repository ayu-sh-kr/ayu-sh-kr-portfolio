# Triolet 1.7B runs offline in a browser. Is WebGPU faster?

[Triolet 1.7B](https://huggingface.co/LISNlab/Triolet-1.7B/commit/2da95497eb63b52c37d6352384d0ec77866b3880) is a reasoning model that answers in French and English, even when the browser is offline. Luc Pommeret at LISN, Université Paris-Saclay, released it on 30 November. The [browser demo](https://triolet.pages.lisn.upsaclay.fr/?lang=en) downloads the model once and caches it for later visits.

On an Apple M5 Pro, **WebGPU delivered the first token in 48 milliseconds** for a short English prompt. WebAssembly took 88 ms. By token 128, the eight-thread WebAssembly engine was nearly a second ahead.

## How 1.7 billion parameters fit in a browser

Pommeret trained Triolet to predict the next token in answers written by Liquid AI’s LFM3-1.7B. To shrink the file, he used [ternary weights](https://triolet.pages.lisn.upsaclay.fr/triolet-en.html). Each entry in its main weight matrices can be −1, 0 or +1. Groups of 128 weights share a scale factor. The browser version also cuts the vocabulary from 128,000 tokens to 80,000.

That brings the [browser weights](https://huggingface.co/LISNlab/Triolet-1.7B/blob/main/TECHNICAL.md) down to **354.5 MB**. The tokenizer adds 3.9 MB. Pommeret reports about 500 MB of browser memory and a speed of 20.7 tokens per second on an iPhone 11.

On the Mac, the WebAssembly engine allocated 472 MB of linear memory at startup. That figure excludes JavaScript and the rest of the page.

## When does WebAssembly catch up?

The benchmark asked Triolet to explain how to read a CSV file in a browser without uploading it. The English prompt took 36 tokens including the chat template. The French version took 41.

Each engine first processes the whole prompt, then generates the reply one token at a time. On the English prompt, WebAssembly generated **228 tokens per second** after the first token, against **81** for WebGPU.

<div class="benchmark-table" role="region" aria-label="Median time to the 128th token in Edge on an Apple M5 Pro" tabindex="0">

| Token 128 | WebGPU | WebAssembly |
| :--- | ---: | ---: |
| English | 1.61 s | 0.64 s |
| French | 1.62 s | 0.67 s |

</div>

The [timings](/news/assets/triolet-1-7b-offline-browser-benchmark/timings.csv) are medians of 14 warm runs per engine and language in headless Microsoft Edge 159 on a 24 GB MacBook Pro.

The test loaded [LISN’s browser engines](https://gitlab.lisn.upsaclay.fr/triolet/triolet.pages.lisn.upsaclay.fr/-/tree/472ddb622d9f9b01dcb138b233f632ad9ba481b5/site), set Edge’s test session to offline mode and shut down the local server. The browser made no further requests. The test left out the demo’s calculator and Wikipedia search.

Each speed run began with the model in memory, a fresh conversation and thinking off. Triolet chose the most likely next token at each step. Time to first token included tokenisation.

![WebGPU starts ahead. WebAssembly takes the lead at token seven and reaches token twelve in 140 ms, compared with 181 ms for WebGPU.](/news/assets/triolet-1-7b-offline-browser-benchmark/first-tokens.svg)

In the second batch of seven runs, the benchmark [recorded when each token arrived](/news/assets/triolet-1-7b-offline-browser-benchmark/tokens.csv). WebAssembly took the lead on median time at **token seven in English** and **token ten in French**. Both engines stopped at 128 tokens, though their wording differed.

## What if the answer is just two characters?

The [qoolr Dispatch](/news/qoolr-vs-qr-code-text-capacity/) included a [packing list for 40 rugs](/news/assets/qoolr-vs-qr-code-text-capacity/packing.csv). Adding the entire list to a question about roll R1020 brought the prompt to 611 tokens. WebGPU took **0.62 seconds** to produce the first token. WebAssembly took **1.47 seconds**. Both started by repeating the roll number.

A follow-up test on WebAssembly asked about ten rolls in both languages. Each question came with the full list and a 1,024-token budget, including any tokens Triolet spent thinking before answering.

> Which bin holds roll R1002? Return only the bin code.

Triolet copied the row and added “The bin code for roll R1002 is D9.” That took **1.66 seconds** with thinking off. Turning it on yielded just `D9` after **5.90 seconds**.

Across both languages, **18 of 20 direct replies** [included the right code](/news/assets/triolet-1-7b-offline-browser-benchmark/lookup.csv) somewhere in the text. None returned just that code.

With thinking on, ten replies matched exactly. One gave the wrong bin and nine ran out of tokens before giving an answer. All nine were in French. Raising the budget to 3,072 tokens on the same ten French questions took exact matches from **one to nine**. Only roll R1026 still went unanswered.

The length of the visible reply can hide most of the work. Asked in French about roll R1022, Triolet generated **2,116 tokens** before returning `B1`. For an inventory app, the browser could read that code straight from the last column of the CSV.
