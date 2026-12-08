import { execFileSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const ORIGIN = "https://www.ayu-sh-kr.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP = "public/sitemap.xml";
const DEPLOYMENT_MARKER = "indexnow-deployment.txt";
const SHA = /^[a-f0-9]{40}$/;

/** Accept only the configured ownership token format; never include it in logs. */
function keyFromEnvironment() {
  const key = process.env.INDEXNOW_KEY;
  if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key) || key === "indexnow-deployment") {
    throw new Error("Set INDEXNOW_KEY to the same valid token on Vercel and GitHub.");
  }

  return key;
}

/** Match only clean canonical URLs belonging to the production host. */
function canonicalURL(value) {
  const url = new URL(value);
  if (url.origin !== ORIGIN || url.href !== value || !url.pathname.endsWith("/") || url.search || url.hash) {
    throw new Error("IndexNow only accepts canonical portfolio page URLs on www.");
  }

  return url.href;
}

/** Read this site's flat, generated URL set; reject a missing/empty feed. */
export function sitemapEntries(xml) {
  const entries = new Map();

  for (const [, block] of xml.matchAll(/<url>\s*([\s\S]*?)<\/url>/g)) {
    const location = block.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1];
    if (!location) throw new Error("A sitemap entry is missing its URL.");

    const lastModified = block.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1] ?? "";
    entries.set(canonicalURL(location), lastModified);
  }

  if (entries.size === 0) throw new Error("The portfolio sitemap contains no canonical URLs.");
  return entries;
}

/**
 * Select new, substantively updated and retired pages. Resolve historical blog
 * filenames through the authored catalog instead of guessing from the filename.
 */
export function changedURLs(before, after, files, blogCatalog) {
  const changed = new Set();

  for (const [url, lastModified] of after) {
    if (before.get(url) !== lastModified) changed.add(url);
  }
  for (const url of before.keys()) {
    if (!after.has(url)) changed.add(url);
  }

  const blogPaths = new Map();
  for (const [, slug, source] of blogCatalog.matchAll(
    /^    slug: "([^"]+)",$(?:(?!^  \},?$)[\s\S])*?^    source: "(\/blogs\/[^"]+)",$/gm,
  )) {
    blogPaths.set(`public${source}`, `/blog/${slug}/`);
  }

  for (const file of files) {
    const match = file.match(/^public\/(news|events|showcases)\/([^/]+)\.md$/);
    const path = match
      ? `/${match[1] === "showcases" ? "showcase" : match[1]}/${match[2]}/`
      : blogPaths.get(file);
    if (!path) continue;

    const url = `${ORIGIN}${path}`;
    if (after.has(url)) changed.add(url);
  }

  return [...changed].sort();
}

function git(...args) {
  return execFileSync("git", args, {encoding: "utf8", maxBuffer: 8 * 1024 * 1024});
}

/** Emit ownership and deployment proof after SSG, only for Vercel production. */
async function prepare() {
  if (process.env.VERCEL_ENV !== "production" || !process.env.INDEXNOW_KEY) return;

  const key = keyFromEnvironment();
  const sha = process.env.VERCEL_GIT_COMMIT_SHA;
  if (!sha || !SHA.test(sha)) {
    throw new Error("IndexNow requires a Git-backed Vercel production deployment.");
  }

  await Promise.all([
    writeFile(resolve("dist", `${key}.txt`), key),
    writeFile(resolve("dist", DEPLOYMENT_MARKER), `${sha}\n`),
  ]);
}

/** Read a small public verification document without redirects or key leakage. */
async function readProduction(path) {
  let response;
  try {
    response = await fetch(`${ORIGIN}/${path}`, {
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new Error("Could not read a production IndexNow verification document on www.");
  }
  if (response.status !== 200) {
    throw new Error(`A production IndexNow verification document returned HTTP ${response.status}.`);
  }

  return (await response.text()).trim();
}

/**
 * Verify the live deployment and the ownership file before notifying IndexNow.
 * A 202 means received but not yet verified; neither success code means indexed.
 */
async function submit() {
  const explicit = process.env.INDEXNOW_URL?.trim();
  const sha = process.env.INDEXNOW_DEPLOYED_SHA || git("rev-parse", "HEAD").trim();
  if (!SHA.test(sha)) throw new Error("Invalid production deployment commit.");
  git("merge-base", "--is-ancestor", sha, "HEAD");

  const after = sitemapEntries(git("show", `${sha}:${SITEMAP}`));
  let urls;
  if (explicit) {
    urls = [canonicalURL(explicit)];
    if (!after.has(urls[0])) throw new Error("Manual tests require a URL present in the deployed sitemap.");
  } else {
    const parent = git("rev-parse", `${sha}^1`).trim();
    const before = sitemapEntries(git("show", `${parent}:${SITEMAP}`));
    const files = git("diff", "--name-only", "-z", parent, sha, "--", "public").split("\0");
    const catalog = git("show", `${sha}:src/configs/blogs.config.ts`);
    urls = changedURLs(before, after, files, catalog);
  }

  if (urls.length === 0) {
    console.log("IndexNow: no changed canonical URLs to submit.");
    return;
  }

  const key = keyFromEnvironment();
  const marker = await readProduction(DEPLOYMENT_MARKER);
  if (marker !== sha) throw new Error("The canonical host is not serving the expected deployment yet.");
  if (await readProduction(`${key}.txt`) !== key) {
    throw new Error("The public IndexNow verification file does not match the configured key.");
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
      host: new URL(ORIGIN).host,
      key,
      keyLocation: `${ORIGIN}/${key}.txt`,
      urlList: urls,
    }),
    redirect: "error",
    signal: AbortSignal.timeout(20_000),
  });

  if (response.status === 200) {
    console.log(`IndexNow accepted ${urls.length} changed URL(s); indexing is not guaranteed.`);
  } else if (response.status === 202) {
    console.warn(`IndexNow received ${urls.length} URL(s); ownership validation is pending.`);
  } else {
    throw new Error(`IndexNow returned HTTP ${response.status}; see docs/indexnow.md.`);
  }
}

if (import.meta.main) {
  const command = process.argv[2];

  try {
    if (command === "prepare") await prepare();
    else if (command === "submit") await submit();
    else throw new Error("Usage: node scripts/indexnow.mjs prepare|submit");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
