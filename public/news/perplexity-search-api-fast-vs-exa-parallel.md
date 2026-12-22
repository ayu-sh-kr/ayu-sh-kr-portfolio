# Perplexity Search API gets faster at $1 per 1,000 requests

Perplexity’s updated **Search API** returned ranked web pages in a median of **130 milliseconds** in the company’s December tests of Fast Search. Perplexity also shortened the excerpts that accompany each link by **70%**. For an AI agent reading a financial report, a single missing line can change the answer.

[Vals AI’s finance benchmark](https://www.vals.ai/benchmarks/fabv2) asks models to compare Rapid7’s third-quarter results in 2025 with the company’s earlier forecasts. Checking the revenue figure alone takes two reports.

In [August](https://investors.rapid7.com/news/news-details/2025/Rapid7-Announces-Second-Quarter-2025-Financial-Results/default.aspx), Rapid7 forecast revenue of $215 million to $217 million. Its [November results](https://investors.rapid7.com/news/news-details/2025/Rapid7-Announces-Third-Quarter-2025-Financial-Results/default.aspx) list **217,960** in the revenue row. A line above the figures says the amounts are in thousands. That puts revenue at $217.96 million, **$960,000 above the top of the range**.

A search snippet can easily include the revenue row and leave out the units. Perplexity says its new extractor preserves the structure of HTML and PDF tables as it trims the surrounding text.

Perplexity also changed how it finds those pages. Its search engine, **Photon**, used to score every match for a keyword when the request arrived. It now scores and sorts the matches when it builds the index. Photon can start with the strongest candidates, then pull the page text from [CobbleDB](/news/perplexity-cobbledb/).

## Perplexity Fast Search vs. Exa Lite and Parallel Fast

Perplexity [timed single searches](https://www.perplexity.ai/en-GB/hub/blog/improving-perplexity-search-api) from December 11 to 17. On its Fast tier, 95% of requests returned within 160 milliseconds. Prices cover 1,000 requests with up to ten results each.

<div class="results-table">

| Search API | Median | Per 1K |
| :--- | :--- | :--- |
| Perplexity Fast | 130 ms | $1 |
| Exa Lite | 289 ms | $4 |
| Parallel Fast | 501 ms | $1 |

</div>

Just one point separated the three on answer quality. In its December 10 [Search Index](https://artificialanalysis.ai/agents/search-api), Artificial Analysis paired each API with GPT-5.6 Luna. Perplexity Fast scored 83 out of 100, followed by Exa Lite and Parallel Fast at 82 each.

[Exa Lite](https://exa.ai/docs/search/quickstart#lite) can return full text from its cache. Ask for text or highlights and it skips pages it hasn’t cached. [Parallel](https://docs.parallel.ai/search/modes) also offers Turbo at the same price as Fast for English and Japanese queries.

On Perplexity, the $1 rate requires `search_type: "fast"`. [Standard search costs $5 per 1,000 requests](https://docs.perplexity.ai/docs/getting-started/pricing). A developer can send up to five queries in one Fast request, so looking for both Rapid7 reports together costs **$0.001**.

## Did faster searches get Claude to an answer sooner?

[Vals AI](https://www.vals.ai/benchmarks/web_search) paired Claude Opus 5.5 with each of the two $1 services across 450 finance questions and 208 legal research tasks. Individual searches averaged 0.25 seconds with Perplexity and 1.08 seconds with Parallel.

Once Vals included the time Claude spent reading sources and writing its answer, the order reversed. A full task took **6 minutes 40 seconds** with Parallel Fast and **7 minutes 20 seconds** with Perplexity Fast. The scores were less than a percentage point apart.

Counting model usage, searches and page retrieval, the average task cost $1.76 with Perplexity and $2.27 with Parallel. At the same price per search, **Perplexity saved 51 cents per task and Parallel saved 40 seconds**.
