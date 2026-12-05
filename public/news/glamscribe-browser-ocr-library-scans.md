# GlamScribe lets volunteers turn library scans into searchable text

A library can put a century-old letter online without making a single word of it searchable. If all it publishes is a scan, you still have to look through the images to find a surname. [GlamScribe](https://glamscribe.com/) puts volunteer browser tabs to work turning those scans into text that readers can search, copy and download.

## One page goes to a browser, the text comes back

The project starts with collections that publish an **IIIF manifest**, a standard description of a digitised item and its page images. Someone submits a manifest from a library, archive or museum. A new institution’s domain needs approval before GlamScribe fetches pages from it. That makes it a way to work through compatible public collections, rather than a general PDF upload tool.

A volunteer opens the site and starts a session. The browser receives page images, runs **optical character recognition (OCR)** using WebGPU, and sends the resulting text back to the service. In the [launch discussion](https://yavchn.com/story/hn/50771474), the developer described a small classifier that looks at script, orientation and type of print before choosing a recognition model. Command-line workers can process pages too; the browser is the route that requires no install.

## The transcription can outlive the tab

Putting recognition in the browser moves the compute to volunteers’ machines. The service still coordinates the queue, checks results against other transcriptions and pages with known text, and publishes the output. Readers can download results as **JSON Lines**, or use IIIF annotations that attach the text to the corresponding page. The image remains available to check an uncertain name or a line of handwriting.

[Tabernetes](/news/browser-compute-tabernetes-llm-os/) showed how a browser tab can act as a worker for a Kubernetes cluster. GlamScribe gives that broader idea a narrower job: read a page, send back the text, and let the next volunteer pick up another one. The useful result is what stays behind after the tab closes: a letter someone can now find by searching for a name.
