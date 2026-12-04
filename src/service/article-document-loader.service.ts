/**
 * Keeps Markdown document transport outside the permalink component.
 * The active article owns cancellation, while this service enforces the Markdown
 * request contract and turns unsuccessful responses into an explicit failure.
 */
export class ArticleDocumentLoaderService {
  /** Loads the configured document for a Dispatch or Events permalink. */
  async load(article: {document: string}, signal: AbortSignal): Promise<string> {
    const response = await fetch(encodeURI(article.document), {
      signal,
      headers: {Accept: "text/markdown,text/plain;q=0.9"},
    });
    if (!response.ok) {
      throw new Error(`Unable to load ${article.document} (${response.status})`);
    }

    if (response.headers.get("content-type")?.includes("text/html")) {
      throw new Error(`Expected Markdown at ${article.document}, received HTML`);
    }
    return response.text();
  }
}
