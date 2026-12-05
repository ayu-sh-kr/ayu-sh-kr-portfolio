# GlamScribe lets volunteers turn library scans into searchable text

On the programme for Ruth Reese’s 1953 Paris recital, the pianist gets a single line beneath the singer’s name. The credit is perfectly legible on Northwestern University’s scan. But a scan captures the letters as pixels. A researcher tracing the pianist’s career could search a whole collection for his surname and miss the page that names him.

[GlamScribe](https://glamscribe.com/) is a new project that turns library scans into searchable text. Volunteers lend their computers to transcribe individual pages, and GlamScribe publishes the results alongside the original images.

## From a library collection to a volunteer’s browser

Anyone can suggest a book, letter or programme by sending GlamScribe the library’s **IIIF manifest**. Once GlamScribe approves the library as a source, its server adds the pages to a queue. Volunteers pick up work by opening the [contribution page](https://glamscribe.com/contribute) and pressing Start.

> **IIIF manifest.** Libraries use the International Image Interoperability Framework (IIIF) to share digitised material. A book’s manifest lists its pages in order and gives the address of each image.

## How GlamScribe reads the page

A handwritten letter and a printed concert programme can call for different recognition models. A volunteer’s computer first examines a thumbnail of the page for details such as the type of lettering and whether the page is upside down. The server uses that information to choose a model, then assigns the scan to a computer that can run it.

![GlamScribe queues a library scan, assigns it to a volunteer browser for recognition, then publishes the returned text alongside the image.](/news/assets/glamscribe-browser-ocr-library-scans/page-to-transcript.svg)

> **Optical character recognition (OCR)** converts lettering in an image into text a reader can select and search. GlamScribe also records where each passage sits on the page, preserving the distinction between a heading and the lines beneath it.

The model that read the Reese programme ran in a volunteer’s browser. It used **WebGPU**, the browser interface for running calculations on the computer’s graphics processor. Volunteers can also run models through a separate command-line program. In both cases, the server receives the text and the location of each passage on the scan.

To check accuracy, GlamScribe occasionally assigns a page for which it already has a transcription. The server [compares the volunteer’s result](https://github.com/tpendragon/glamscribe#distributed-processing-volunteers) with that known text.

## The credit beneath Ruth Reese’s name

GlamScribe [publishes the transcription](https://glamscribe.com/data) as plain text and as annotations that tie each passage to its place on the scan. In the [recital programme](https://glamscribe.com/items/c0051527-0335-4ac1-8e9c-b49099373db5), the line reads “Au piano : Benjamin D. MITCHELL”. A researcher looking for Mitchell can now find that performance by searching the [transcript](https://glamscribe.com/items/c0051527-0335-4ac1-8e9c-b49099373db5/text.txt) for his own name.

*Related reading · [How Tabernetes puts volunteer browser tabs to work](/news/browser-compute-tabernetes-llm-os/).*
