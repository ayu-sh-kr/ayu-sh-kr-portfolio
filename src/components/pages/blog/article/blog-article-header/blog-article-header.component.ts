import {TemplateResult, html} from "@ayu-sh-kr/dota-wrap/rendering";
import {BaseElement, Component, Property, String} from "@ayu-sh-kr/dota-wrap/core";
import {formatBlogDate} from "@app/configs/blogs.config.ts";
import {blogArticleContent} from "@app/data/blog-content.ts";

/** Renders the metadata and title that introduce a loaded blog article. */
@Component({
  selector: "blog-article-header",
  shadow: false,
})
export class BlogArticleHeaderComponent extends BaseElement {
  /** Category label rendered in the article metadata row. */
  @Property({name: "category", type: String})
  category = "";

  /** Reading estimate displayed beside the category, independent of date wrapping. */
  @Property({name: "reading-time", type: String})
  readingTime = "";

  /** Original ISO publication date, retained when the article is revised. */
  @Property({name: "published", type: String})
  published = "";

  /** Optional ISO revision date. Unrevised posts show only their publication date. */
  @Property({name: "updated", type: String})
  updated = "";

  /** Authored article title. */
  @Property({name: "title", type: String})
  title = "";

  /** Plain-text article introduction from the catalogue, empty until supplied. */
  @Property({name: "description", type: String})
  description = "";

  /** Authored writer name. */
  @Property({name: "writer", type: String})
  writer = "";

  /** Creates the static article-header element. */
  constructor() {
    super();
  }

  /** Renders the semantic article header from route-owned article metadata. */
  render(): TemplateResult {
    return html`
      <header class="blog-article-header">
        <div class="blog-meta-row blog-article-meta">
          <span class="blog-article-summary">
            <span class="blog-chip">${this.category}</span>
            <span>${this.readingTime}</span>
          </span>
          <span class="blog-article-dates">
            ${this.published ? html`<time datetime="${this.published}">${formatBlogDate(this.published, true)}</time>` : ""}
            ${this.updated ? html`
              <time datetime="${this.updated}">${blogArticleContent.updatedPrefix} ${formatBlogDate(this.updated, true)}</time>
            ` : ""}
          </span>
        </div>
        <h1>${this.title}</h1>
        <p class="blog-article-lede">${this.description}</p>
        <p class="blog-article-author">${blogArticleContent.authorPrefix} ${this.writer}</p>
      </header>
    `;
  }
}
