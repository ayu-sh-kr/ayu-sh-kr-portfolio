import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { changedURLs, sitemapEntries } from "../scripts/indexnow.mjs";

const origin = "https://www.ayu-sh-kr.com";
const script = fileURLToPath(new URL("../scripts/indexnow.mjs", import.meta.url));

test("reads the production sitemap and rejects a noncanonical host or empty feed", () => {
  const xml = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(sitemapEntries(xml).size > 100);
  assert.throws(() => sitemapEntries(xml.replaceAll("www.ayu-sh-kr.com", "ayu-sh-kr.com")), /canonical/);
  assert.throws(() => sitemapEntries("<urlset></urlset>"), /no canonical URLs/);
});

test("selects changed, retired and new pages without reposting the sitemap", () => {
  const current = sitemapEntries(`<urlset>
    <url><loc>${origin}/news/new/</loc></url>
    <url><loc>${origin}/news/updated/</loc><lastmod>2026-12-08</lastmod></url>
    <url><loc>${origin}/events/title/</loc></url>
    <url><loc>${origin}/blog/renamed/</loc></url>
    <url><loc>${origin}/news/same/</loc></url>
  </urlset>`);
  const previous = new Map(current);
  previous.delete(`${origin}/news/new/`);
  previous.set(`${origin}/news/updated/`, "2026-12-07");
  previous.set(`${origin}/news/retired/`, "");

  const catalog = `  {
    slug: "renamed",
    source: "/blogs/tutorial/Old-Filename.md",
  },`;
  const files = [
    "public/blogs/tutorial/Old-Filename.md",
    "public/events/title.md",
    "public/news/absent.md",
    "public/news/assets/same/photo.svg",
  ];
  assert.deepEqual(changedURLs(previous, current, files, catalog), [
    `${origin}/blog/renamed/`,
    `${origin}/events/title/`,
    `${origin}/news/new/`,
    `${origin}/news/retired/`,
    `${origin}/news/updated/`,
  ]);
  assert.deepEqual(changedURLs(current, current, [], catalog), []);
});

test("publishes verification only to production output, not to previews", () => {
  const cwd = mkdtempSync(resolve(tmpdir(), "portfolio-indexnow-test-"));
  const output = resolve(cwd, "dist");
  const sha = "f".repeat(40);
  const key = "fixture-indexnow-key";

  try {
    mkdirSync(output);
    const env = {...process.env, INDEXNOW_KEY: key, VERCEL_GIT_COMMIT_SHA: sha};
    execFileSync(process.execPath, [script, "prepare"], {cwd, env: {...env, VERCEL_ENV: "preview"}});
    assert.deepEqual(readdirSync(output), []);

    execFileSync(process.execPath, [script, "prepare"], {cwd, env: {...env, VERCEL_ENV: "production"}});
    assert.equal(readFileSync(resolve(output, `${key}.txt`), "utf8").trim(), key);
    assert.equal(readFileSync(resolve(output, "indexnow-deployment.txt"), "utf8").trim(), sha);
  } finally {
    rmSync(cwd, {recursive: true, force: true});
  }
});

test("submits exactly the validated canonical URL after checking production files", () => {
  const sha = execFileSync("git", ["rev-parse", "HEAD"], {encoding: "utf8"}).trim();
  const key = "fixture-indexnow-key";
  const url = `${origin}/news/openpencil-0-18-vue-figma-motion/`;
  const mockedFetch = `
    import assert from "node:assert/strict";
    const requests = [];
    globalThis.fetch = async (url, options) => {
      requests.push(url);
      assert.equal(options.redirect, "error");
      if (requests.length === 1) {
        assert.equal(url, ${JSON.stringify(`${origin}/indexnow-deployment.txt`)});
        return new Response(${JSON.stringify(sha)});
      }
      if (requests.length === 2) {
        assert.equal(url, ${JSON.stringify(`${origin}/${key}.txt`)});
        return new Response(${JSON.stringify(key)});
      }
      assert.equal(url, "https://api.indexnow.org/indexnow");
      assert.equal(options.method, "POST");
      assert.deepEqual(JSON.parse(options.body), ${JSON.stringify({
        host: new URL(origin).host,
        key,
        keyLocation: `${origin}/${key}.txt`,
        urlList: [url],
      })});
      return new Response(null, {status: 200});
    };
    process.on("exit", () => assert.equal(requests.length, 3));
  `;

  const output = execFileSync(process.execPath, [
    "--import", `data:text/javascript,${encodeURIComponent(mockedFetch)}`, script, "submit",
  ], {
    encoding: "utf8",
    env: {...process.env, INDEXNOW_DEPLOYED_SHA: sha, INDEXNOW_KEY: key, INDEXNOW_URL: url},
  });

  assert.match(output, /accepted 1 changed URL/);
  assert.doesNotMatch(output, /fixture-indexnow-key/);
});
