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
import {PortfolioIndexComponent} from "@app/components/pages/home/navigation/section-index/section-index.component.ts";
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
  PortfolioIndexComponent,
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

it("keeps all homepage sections between the shared header and footer", () => {
  const root = document.createElement("div");
  const view = render(root, new HomePage().render());
  expect([...root.children].map((node) => node.localName)).toEqual(["app-header", "main", "app-footer"]);
  expect([...root.querySelectorAll("main > *")].map((node) => node.localName)).toEqual([
    "portfolio-hero", "portfolio-work", "portfolio-journey", "portfolio-services", "portfolio-skills",
    "portfolio-speaking", "portfolio-blog", "portfolio-dispatch", "portfolio-contact", "portfolio-motion-controller",
  ]);
  view.dispose();
});

it("keeps both hero actions and links the intro and work rail to the Astrology API case study", () => {
  const root = document.createElement("div");
  const hero = render(root, new PortfolioHeroComponent().render());
  expect(root.querySelector("#hero-inner img")?.getAttribute("src")).toBe("/images/ayush-seated.webp");
  expect([...root.querySelectorAll(".hero-actions a")].map((a) => a.getAttribute("href"))).toEqual(["#work-wrap", "#contact"]);
  const intro = [...root.querySelectorAll(".hero-summary a")].map((a) => a.getAttribute("href"));
  expect(intro).toEqual(["astrology-api", "dota-wrap"].map((slug) => `/showcase/${getShowcaseProject(slug)?.slug}/`));
  hero.dispose();

  const work = render(root, new PortfolioWorkComponent().render());
  const cards = [...root.querySelectorAll("#work-rail .work-card")];
  expect(cards.map((card) => card.querySelector("h3")?.textContent?.trim())).toEqual([
    "Dota Wrap", "Astrology API", "Sacrena", "Production AI agents", "Webingo", "Work with me",
  ]);
  expect(cards[1]?.querySelector("a")?.getAttribute("href")).toBe(intro[0]);
  work.dispose();
});

it("connects all career milestones and renders each project with its original links and technologies", () => {
  const root = document.createElement("div");
  const journey = render(root, new PortfolioJourneyComponent().render());
  const chapters = [...root.querySelectorAll("article.journey-chapter")];
  expect(chapters).toHaveLength(portfolioContent.journey.length);
  expect(chapters[0]?.id).toBe(`chapter-${portfolioContent.journey.length - 1}`);
  portfolioContent.journey.forEach((entry, index) => {
    const chapter = root.querySelector(`#chapter-${index}`);
    expect(chapter?.closest("details, [hidden]")).toBeNull();
    expect(chapter?.querySelector("h3")?.textContent).toContain(entry.title);
    expect(chapter?.textContent).toContain(entry.body);
    expect(chapter?.textContent).toContain(entry.meta);
    expect(chapter?.textContent).toContain(entry.label);
  });
  journey.dispose();

  const work = render(root, new PortfolioWorkComponent().render());
  const items = [...root.querySelectorAll("article.work-card")];
  expect(items).toHaveLength(portfolioContent.work.length);
  portfolioContent.work.forEach((project, index) => {
    const item = items[index]!;
    expect(item.closest("details, [hidden]")).toBeNull();
    expect(item.querySelector("h3")?.textContent).toContain(project.title);
    expect(item.querySelectorAll("a")).toHaveLength(1);
    const icon = item.querySelector("a .app-icon-circle svg.app-icon[aria-hidden='true']");
    expect(icon?.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(icon?.querySelector("path")?.getAttribute("d")).toBeTruthy();
    expect(item.textContent).toContain(project.eyebrow);
    expect(item.textContent).toContain(project.body);
    expect([...item.querySelectorAll(".home-meta span")].map(chip => chip.textContent)).toEqual(project.chips);
    const link = item.querySelector("a")!;
    expect(link.getAttribute("href")).toBe(project.link.href);
    expect(link.getAttribute("target")).toBe(project.link.external ? "_blank" : null);
  });
  expect(root.querySelector('a[href="/showcase/"]')).not.toBeNull();
  work.dispose();
});

it("keeps all topics, skills, services and contact methods available", () => {
  const root = document.createElement("div");
  const talks = render(root, new PortfolioSpeakingComponent().render());
  expect(root.querySelectorAll('.topic a[href="#contact"]')).toHaveLength(portfolioContent.speaking.topics.length);
  expect(root.querySelector(".sp-invite a")?.getAttribute("href")).toBe(portfolioContent.speaking.invite.primaryCta.href);
  talks.dispose();

  const skills = render(root, new PortfolioSkillsComponent().render());
  const items = [...root.querySelectorAll("dd span")].map((chip) => chip.textContent);
  expect(items).toEqual(portfolioContent.skills.flatMap((group) => [...group.items]));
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

it("keeps each homepage section readable without opening a panel or starting an animation", () => {
  const root = document.createElement("div");
  const sections = [
    PortfolioWorkComponent,
    PortfolioJourneyComponent,
    PortfolioServicesComponent,
    PortfolioSkillsComponent,
    PortfolioSpeakingComponent,
    PortfolioBlogComponent,
    PortfolioDispatchComponent,
    PortfolioContactComponent,
  ];
  const navigation = document.createElement("div");
  const index = render(navigation, new PortfolioIndexComponent().render());
  const prints = new Set<string>();
  for (const Section of sections) {
    const view = render(root, new Section().render());
    const section = root.querySelector("section.home-section")!;
    const headingId = section.getAttribute("aria-labelledby");
    expect(section.querySelector("h2")?.id).toBe(headingId);
    const canvas = section.querySelector<HTMLCanvasElement>("canvas[data-print]")!;
    expect(canvas.getAttribute("aria-hidden")).toBe("true");
    const icon = navigation.querySelector(`a[href="#${section.id}"] .app-icon-circle svg path`);
    const drawing = section.querySelector(".home-print svg[aria-hidden='true'] path")?.getAttribute("d");
    expect(drawing).toBeTruthy();
    expect(icon?.getAttribute("d")).toBe(drawing);
    prints.add(drawing!);
    expect(section.querySelector("[hidden], details, [role='tabpanel'], [inert]")).toBeNull();
    view.dispose();
  }
  expect(prints.size).toBe(sections.length);
  index.dispose();
});

it("keeps the descriptions, technology lists and targets of all service and talk entries", () => {
  const root = document.createElement("div");
  const services = render(root, new PortfolioServicesComponent().render());
  const offers = [...root.querySelectorAll("#services article")];
  portfolioContent.services.items.forEach((item, index) => {
    expect(offers[index]?.textContent).toContain(item.title);
    expect(offers[index]?.textContent).toContain(item.body);
  });
  services.dispose();

  const talks = render(root, new PortfolioSpeakingComponent().render());
  const topics = [...root.querySelectorAll(".topic")];
  portfolioContent.speaking.topics.forEach((topic, index) => {
    const entry = topics[index]!;
    expect(entry.textContent).toContain(topic.title);
    expect(entry.textContent).toContain(topic.body);
    expect([...entry.querySelectorAll(".home-meta span")].map(chip => chip.textContent)).toEqual(topic.chips);
    expect(entry.querySelector("a")?.getAttribute("href")).toBe(portfolioContent.speaking.topicLink.href);
  });
  talks.dispose();
});

it("links directly to every full Dispatch story summary and the sponsorship invitation", () => {
  const root = document.createElement("div");
  const view = render(root, new PortfolioDispatchComponent().render());
  const { stories, partnership } = portfolioContent.editorial.dispatch;
  const links = [...root.querySelectorAll(".dispatch-index a")];
  expect(links).toHaveLength(stories.length + 1);
  stories.forEach((story, index) => {
    const target = root.querySelector(links[index]!.getAttribute("href")!)!;
    expect(target.textContent).toContain(story.title);
    expect(target.textContent).toContain(story.topic);
    expect(target.textContent).toContain(story.summary);
    expect(target.querySelector("a")?.getAttribute("href")).toBe(`/news/${story.slug}/`);
  });
  const sponsor = root.querySelector(links.at(-1)!.getAttribute("href")!)!;
  expect(sponsor.textContent).toContain(partnership.body);
  expect(sponsor.querySelector("a")?.getAttribute("href")).toBe(partnership.link.href);
  view.dispose();
});

it("offers the chapter index on the home route only and targets every section once", () => {
  const root = document.createElement("div");
  const header = new AppHeaderComponent();
  const other = render(root, header.render());
  expect(root.querySelector("portfolio-index")).toBeNull();
  other.dispose();

  const home = render(root, new HomePage().render());
  header.sectionIndex = root.querySelector("app-header")!.getAttribute("section-index")!;
  home.dispose();
  const view = render(root, header.render());
  expect(root.querySelector("portfolio-index")).not.toBeNull();
  view.dispose();

  const index = render(root, new PortfolioIndexComponent().render());
  const target = root.querySelector("button")!.getAttribute("popovertarget");
  const links = root.querySelectorAll(`#${target} a`);
  expect([...links].map(link => link.getAttribute("href"))).toEqual([
    "#hero-wrap", "#work-wrap", "#journey-wrap", "#services", "#skills", "#speaking", "#blog", "#dispatch", "#contact",
  ]);
  index.dispose();
});
