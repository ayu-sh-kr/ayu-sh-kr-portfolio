import "reflect-metadata";
import {afterEach, expect, it} from "vitest";
import {hydrate, isTemplateResult, render, setHydrationEmit, update} from "@ayu-sh-kr/dota-wrap/rendering";
import {PortfolioDispatchComponent} from "@app/components/pages/home/dispatch/dispatch-section/dispatch-section.component.ts";
import {PortfolioBlogComponent} from "@app/components/pages/home/blog/blog-section/blog-section.component.ts";
import {PortfolioHeroComponent} from "@app/components/pages/home/hero/hero-section/hero-section.component.ts";
import {PortfolioWorkComponent} from "@app/components/pages/home/projects/projects-section/projects-section.component.ts";
import {PortfolioJourneyComponent} from "@app/components/pages/home/journey/journey-section/journey-section.component.ts";
import {PortfolioSpeakingComponent} from "@app/components/pages/home/speaking/speaking-section/speaking-section.component.ts";
import {PortfolioSkillsComponent} from "@app/components/pages/home/skills/skills-section/skills-section.component.ts";
import {PortfolioServicesComponent} from "@app/components/pages/home/services/services-section/services-section.component.ts";
import {PortfolioContactComponent} from "@app/components/pages/home/contact/about-contact-section/about-contact-section.component.ts";
import {portfolioContent} from "@app/data/portfolio-content.ts";
import {getShowcaseProject} from "@app/data/showcase-content.ts";
import {HomePage} from "@app/pages/home.page.ts";
import {AppHeaderComponent} from "@app/components/utils/header/app-header/app-header.component.ts";
import {BlogListComponent} from "@app/components/pages/blog/index/archive/blog-list/blog-list.component.ts";
import {NewsIndexComponent} from "@app/components/pages/news/index/news-index/news-index.component.ts";
import {ActionButtonComponent} from "@app/components/utils/action-button/action-button.component.ts";
import {ArticleShareComponent} from "@app/components/utils/article-share/article-share.component.ts";
import {DesignIndexReferenceComponent} from "@app/components/pages/design/index/reference/design-index-reference/design-index-reference.component.ts";

import {PricingProjectSpecFormComponent} from "@app/components/pages/pricing/start-project/project-spec-form/project-spec-form.component.ts";
import {PricingProjectQuoteFormComponent} from "@app/components/pages/pricing/start-project/project-quote-form/project-quote-form.component.ts";
import {PricingProjectIdeaFormComponent} from "@app/components/pages/pricing/start-project/project-idea-form/project-idea-form.component.ts";

const components = [
  HomePage,
  PortfolioHeroComponent,
  PortfolioJourneyComponent,
  PortfolioWorkComponent,
  PortfolioDispatchComponent,
  PortfolioBlogComponent,
  PortfolioSpeakingComponent,
  PortfolioSkillsComponent,
  PortfolioServicesComponent,
  PortfolioContactComponent,
  AppHeaderComponent,
  BlogListComponent,
  NewsIndexComponent,
  ActionButtonComponent,
  ArticleShareComponent,
  DesignIndexReferenceComponent,
  PricingProjectSpecFormComponent,
  PricingProjectQuoteFormComponent,
  PricingProjectIdeaFormComponent,
];

afterEach(() => {
  setHydrationEmit(false);
});

it.each(components)("adopts prerendered nodes without duplicating the tree", (Component) => {
  const name = `test-hydration-${Component.name.toLowerCase()}`;
  if (!customElements.get(name)) customElements.define(name, Component);
  const component = new Component();
  if (component instanceof ArticleShareComponent) {
    component.articleTitle = "Java & <Redis>";
    component.canonicalUrl = "https://www.ayu-sh-kr.com/blog/example/";
  }
  if (component instanceof PricingProjectSpecFormComponent) component.specNotes = "</textarea><script>example & text</script>";
  if (component instanceof PricingProjectQuoteFormComponent) component.scope = "Scope & constraints";
  if (component instanceof PricingProjectIdeaFormComponent) component.success = "Keep <input> text literal";
  const output = component.render();
  expect(isTemplateResult(output)).toBe(true);
  setHydrationEmit(true);
  const serverRoot = document.createElement("div");
  render(serverRoot, output);
  const clientRoot = document.createElement("div");
  clientRoot.innerHTML = serverRoot.innerHTML;
  for (const attribute of serverRoot.attributes) clientRoot.setAttribute(attribute.name, attribute.value);
  const nodes = [...clientRoot.querySelectorAll("*")];
  expect(nodes.length).toBeGreaterThan(0);
  const view = hydrate(clientRoot, component.render(), {mismatch: "throw"});
  expect(clientRoot.querySelectorAll("*")).toHaveLength(nodes.length);
  nodes.forEach((node, index) => expect(clientRoot.querySelectorAll("*")[index]).toBe(node));
  update(view, component.render());
  expect(clientRoot.querySelectorAll("*")).toHaveLength(nodes.length);
  nodes.forEach((node, index) => expect(clientRoot.querySelectorAll("*")[index]).toBe(node));
  expect(clientRoot.textContent).not.toContain("[object Object]");
  const textarea = clientRoot.querySelector("textarea");
  if (textarea) {
    expect(textarea.value).not.toContain("<!--dh:");
    expect(textarea.value).not.toContain("<!--/dh:");
    expect(clientRoot.querySelector("script")).toBeNull();
  }
});

it("patches a text property while retaining the native button", () => {
  const component = new ActionButtonComponent();
  component.label = "Before & after";
  const root = document.createElement("div");
  const view = render(root, component.render());
  const button = root.querySelector("button");
  component.label = "<Continue>";
  update(view, component.render());
  expect(root.querySelector("button")).toBe(button);
  expect(root.querySelector(".action-button__label")?.textContent).toBe("<Continue>");
  expect(root.querySelector("continue")).toBeNull();
});

it("leads with projects and keeps all homepage sections between the shared header and footer", () => {
  const root = document.createElement("div");
  const view = render(root, new HomePage().render());
  expect([...root.children].map((node) => node.localName)).toEqual(["app-header", "main", "app-footer"]);
  expect([...root.querySelectorAll("main > *")].map((node) => node.localName)).toEqual([
    "portfolio-hero", "portfolio-work", "portfolio-journey", "portfolio-skills", "portfolio-services",
    "portfolio-speaking", "portfolio-dispatch", "portfolio-blog", "portfolio-contact", "portfolio-motion-controller",
  ]);
  view.dispose();
});

it("keeps both hero actions and links the intro and work grid to the Astrology API case study", () => {
  const root = document.createElement("div");
  const hero = render(root, new PortfolioHeroComponent().render());
  expect(root.querySelector("#hero-inner img")?.getAttribute("src")).toBe("/images/ayush-seated.webp");
  expect([...root.querySelectorAll(".hero-actions a")].map((a) => a.getAttribute("href"))).toEqual(["#work-wrap", "#contact"]);
  const intro = [...root.querySelectorAll(".hero-summary a")].map((a) => a.getAttribute("href"));
  expect(intro).toEqual(["astrology-api", "dota-wrap"].map((slug) => `/showcase/${getShowcaseProject(slug)?.slug}/`));
  hero.dispose();

  const work = render(root, new PortfolioWorkComponent().render());
  const cards = [...root.querySelectorAll("#work-wrap .work-card")];
  expect(cards.map((card) => card.querySelector("h3")?.textContent?.trim())).toEqual([
    "Dota Wrap", "Astrology API", "Sacrena", "Production AI agents", "Webingo", "Work with me",
  ]);
  expect(cards[1]?.querySelector("a")?.getAttribute("href")).toBe(intro[0]);
  work.dispose();
});

it("links each introductory shortcut to an existing homepage section", () => {
  const root = document.createElement("div");
  render(root, new PortfolioHeroComponent().render());
  const shortcuts = [...root.querySelectorAll(".hero-sections a")].map(link => link.getAttribute("href"));
  const sections = [PortfolioJourneyComponent, PortfolioSkillsComponent, PortfolioServicesComponent, PortfolioSpeakingComponent];
  expect(shortcuts).toHaveLength(sections.length);
  sections.forEach((Component, index) => {
    const section = document.createElement("div");
    render(section, new Component().render());
    expect(shortcuts[index]).toBe(`#${section.querySelector("section")?.id}`);
  });
});

it("shows the full career timeline without waiting for scroll events", () => {
  const root = document.createElement("div");
  const journey = render(root, new PortfolioJourneyComponent().render());
  const chapters = [...root.querySelectorAll("#journey-wrap article")];
  expect(chapters).toHaveLength(portfolioContent.journey.length);
  portfolioContent.journey.forEach((chapter, index) => {
    const article = chapters[index]!;
    expect(article.id).toBe(`chapter-${index}`);
    expect(article.querySelector("h3")?.textContent).toContain(chapter.title);
    for (const value of [chapter.label, chapter.body, chapter.meta]) {
      expect(article.textContent).toContain(value);
    }
  });
  journey.dispose();
});

it("keeps project details, tags and actions available without stepping through a rail", () => {
  const root = document.createElement("div");
  const work = render(root, new PortfolioWorkComponent().render());
  const cards = [...root.querySelectorAll(".work-card")];
  expect(cards).toHaveLength(portfolioContent.work.length);
  portfolioContent.work.forEach((project, index) => {
    const card = cards[index]!;
    expect(card.textContent).toContain(project.body);
    expect([...card.querySelectorAll(".motion-chip")].map(chip => chip.textContent)).toEqual(project.chips);
    const link = card.querySelector("a")!;
    expect(link.getAttribute("href")).toBe(project.link.href);
    expect(link.getAttribute("target")).toBe(project.link.external ? "_blank" : null);
  });
  expect(root.querySelector('a[href="/showcase/"]')).not.toBeNull();
  work.dispose();
});

it("keeps all topics, skills, services and contact methods available", () => {
  const root = document.createElement("div");
  const talks = render(root, new PortfolioSpeakingComponent().render());
  expect(root.querySelectorAll("[data-tilt]")).toHaveLength(portfolioContent.speaking.topics.length);
  expect(root.querySelector(".sp-invite a")?.getAttribute("href")).toBe(portfolioContent.speaking.invite.primaryCta.href);
  talks.dispose();

  const skills = render(root, new PortfolioSkillsComponent().render());
  const groups = [...root.querySelectorAll("#skills .skill-group")];
  expect(groups.map(group => group.querySelector("dt")?.textContent)).toEqual(portfolioContent.skills.map(group => group.name));
  expect(groups.map(group => group.querySelector("dd")?.textContent)).toEqual(portfolioContent.skills.map(group => group.items.join(" · ")));
  skills.dispose();

  const services = render(root, new PortfolioServicesComponent().render());
  expect(root.querySelectorAll("#services article")).toHaveLength(portfolioContent.services.items.length);
  expect(root.querySelector('#services a[href="/pricing/"]')).not.toBeNull();
  services.dispose();

  const contact = render(root, new PortfolioContactComponent().render());
  const {emailHref, resumeHref, github, linkedin} = portfolioContent.contact;
  expect([...root.querySelectorAll("[data-analytics-contact]")].map((link) => link.getAttribute("href")))
    .toEqual([emailHref, resumeHref, github, linkedin]);
  contact.dispose();
});
