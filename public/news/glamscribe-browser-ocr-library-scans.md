# GlamScribe lets volunteers turn library scans into searchable text

Who played piano at Ruth Reese’s Paris recital in 1953? Northwestern University has a scan of the programme, and the pianist’s name is printed just below hers. You can zoom in and read it. But if the scan is all you have, typing “piano” into Find gets you nowhere. The browser sees a picture of the word.

[GlamScribe](https://glamscribe.com/) is a new volunteer project that gives scans like this one a searchable text copy. A library supplies the page images, volunteers lend their computers to read them, and anyone can download the result.

## How a library scan reaches a volunteer

Anyone can suggest a digitised item by sending GlamScribe a link to its **IIIF manifest**. Once the project approves the library’s website, GlamScribe uses that list to put individual pages in a queue. A volunteer can open the [contribution page](https://glamscribe.com/contribute) and press Start. Someone with a few minutes to spare can help with a single page of a much longer book.

> **What is a IIIF manifest?** Libraries use the International Image Interoperability Framework (IIIF) to share digitised collections. For a book, the manifest lists the pages in order and tells a viewer where to get each image.

## How the browser reads a page

Before a computer can read a page, it helps to know what’s on it. A volunteer’s computer examines a small copy of the scan for clues such as handwriting, print and the direction the page faces. GlamScribe’s server uses those clues to choose a recognition model and assigns the page to a volunteer who can run it. Sorting a page and reading it can happen on different computers.

![A library supplies a page list to GlamScribe. Its server assigns a scan to a volunteer browser for text recognition, receives the text back and publishes it beside the scan.](/news/assets/glamscribe-browser-ocr-library-scans/page-to-transcript.svg)

> **Optical character recognition (OCR)** turns the shapes of letters in an image into text you can select. On the recital programme, it also matters which words belong together. The software identifies the title and performer credits as separate blocks so the lines can be read in order.

The recital programme was read in a browser tab. A feature called **WebGPU** gives the model access to the volunteer’s graphics processor. Some pages call for a model that volunteers run in a separate program. Either way, the volunteer’s computer sends back the words it found and their positions on the page.

GlamScribe also gives volunteers occasional pages whose text it already knows. Comparing what comes back with that reference lets the project check a worker’s accuracy. Its [architecture notes](https://github.com/tpendragon/glamscribe#distributed-processing-volunteers) describe how those checks work.

## What the next reader can find

GlamScribe publishes each finished page with its scan. Readers can download the words as plain text. For anyone building a collection or a viewer, the [data downloads](https://glamscribe.com/data) also include a record for each page and annotations that link passages to their locations on the image.

Open the [transcribed programme](https://glamscribe.com/items/c0051527-0335-4ac1-8e9c-b49099373db5) and the credit is easy to find. Search the text for “piano” and you land on **Benjamin D. Mitchell**. You can check his name against the printed line or copy it straight into your notes from the [downloadable transcript](https://glamscribe.com/items/c0051527-0335-4ac1-8e9c-b49099373db5/text.txt). The next reader looking for the pianist can find him with the same search.

*Related reading · [How Tabernetes puts volunteer browser tabs to work](/news/browser-compute-tabernetes-llm-os/).*
