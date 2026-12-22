# Perplexity Search API gets faster: how it compares with Exa and Parallel

Perplexity rebuilt how its **Search API** finds pages and picks passages from them. In the company’s December 11–17 evaluation, a single Fast Search call returned in **130 milliseconds at the median** and 160 milliseconds at the 95th percentile. The price stayed at $1 per 1,000 requests.

That timing ends when the search results arrive. The API returns ranked pages and text from them; any model that reads those passages and writes an answer runs afterward.

## What changed behind the search box?

A page about a regulation might contain the rule itself, a navigation menu and links to other laws. All three contain words a search engine could match. Perplexity now uses a model to pick out the main text of HTML pages and a separate extractor that can read scanned PDFs. The company says the share of useful text it extracted rose from 72% to 91%.

Its search engine, **Photon**, also does more work before the request arrives. For each search term, it stores candidate pages in order of relevance instead of calculating every score at query time. At lookup, Photon starts with the strongest matches. [CobbleDB](/news/perplexity-cobbledb/), Perplexity’s document store, supplies the page text.

The [Search API documentation](https://docs.perplexity.ai/docs/search/quickstart) shows what reaches the application. A search for battery recycling policy returns the EU regulation alongside other sources. Each result includes a title, URL and a relevant passage. An app can show the original regulation or pass that passage to a model, much as [retrieval over a private help centre](/news/anthropic-contextual-retrieval-rag/) supplies the evidence for an answer.

## Perplexity Fast Search vs. Exa Lite and Parallel Fast

These are list prices for 1,000 search requests. The difference is what each call can bring back.

<div class="results-table">

| Search mode | What comes back | Per 1,000 |
| :--- | :--- | :--- |
| Perplexity Fast | Ranked pages with relevant passages. | $1 |
| Parallel Fast | Ten results with excerpts by default. | $1 |
| Exa Lite | Up to ten results; cached text or highlights on request. | $4 |

</div>

[Parallel](https://docs.parallel.ai/getting-started/pricing) lets developers vary excerpt length without changing the price. Its [Turbo mode](https://docs.parallel.ai/search/modes) costs the same and currently supports English and Japanese queries. [Exa Lite](https://exa.ai/docs/search/quickstart#lite) never fetches a page live: ask for text or highlights and a page with no cached copy drops out.

With Perplexity, the important switch is `search_type: "fast"`. Omit it and [standard search costs $5 per 1,000](https://docs.perplexity.ai/docs/getting-started/pricing). One successful Fast request can carry up to five queries for **$0.001 total**. That makes the battery example a useful test: look up EU, US and Japanese rules in one call, then see which passages actually contain the rule. If the app still has to open the original pages, count those fetches too. They’re part of the wait the reader experiences.

## Sources

- [Perplexity’s December 21 engineering report and benchmark methodology](https://www.perplexity.ai/en-GB/hub/blog/improving-perplexity-search-api)
- [Exa’s per-request pricing and additional-result fees](https://exa.ai/pricing)
