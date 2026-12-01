# IBM Granite Embedding Vision R2 searches PDFs without OCR

Press Ctrl+F in a scanned PDF and you may get no matches even when the answer is right there on the page. A chart can pose the same problem: the words in its caption may be searchable, but the details in the image aren’t. IBM’s **Granite Embedding Vision R2**, released on November 30, takes the page image itself as input and ranks pages against a text query.

## How Granite searches page images

The [748M-parameter model](https://huggingface.co/ibm-granite/granite-embedding-748m-vision-r2) turns each page into two kinds of **embeddings**, or numerical representations that search software can compare. One vector summarizes the page for a quick first pass. A set of smaller vectors represents patches of the image, so individual words in a query can match different parts of the same page.

Both come from one pass through the model. You can search with the page-level vector first, then **rerank** the shortlist using the finer-grained vectors. IBM reports about **1.5 KiB per page** for the single vector, versus **147 KiB per page** for the set. Keeping both lets a team switch search strategies without processing the original PDFs again.

## PDF retrieval benchmarks: Indexing speed vs. search quality

In [IBM’s launch tests](https://huggingface.co/blog/ibm-granite/granite-embedding-748m-vision-r2), Granite encoded pages fastest among the 21 retrievers tested. The ranking score, **nDCG**, rewards putting relevant pages near the top. Speed measures page encoding on one NVIDIA H200, not how fast a search returns.

| Visual retriever | Pages encoded per second | Average ranking score |
| --- | ---: | ---: |
| Granite Embedding Vision R2 | 35.3 | 0.721 |
| pplx-embed-v2-late-0.6b | 17.4 | 0.753 |
| VultronRetrieverFlash | 17.1 | 0.710 |

Granite encoded pages about twice as fast as the Perplexity model in this test, while Perplexity ranked relevant pages better. The Granite weights are available under **Apache 2.0**.

[Granite Docling V2](/news/olmicro-granite-docling-v2/) converts a page into structured content; Embedding Vision R2 helps you decide which page to open in the first place. For a scanned report, that means you can search the collection before converting every page into text, then parse the pages you actually need.
