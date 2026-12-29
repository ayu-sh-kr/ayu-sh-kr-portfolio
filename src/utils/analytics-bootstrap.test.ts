import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import {expect, it, vi} from "vitest";

const html = readFileSync("index.html", "utf8");
const tag = html.split("<script>").find((script) => script.includes("window.dataLayer"))!.split("</script>")[0];

function bootstrap(origin: string, search: string) {
  const context = {window: {dataLayer: [] as unknown[][]}, location: new URL(origin + "/subscription/verify" + search),
    addEventListener: vi.fn(), URLSearchParams};
  runInNewContext(tag, context);
  return context;
}

it("does not load analytics on preview hosts", () => {
  const preview = bootstrap("https://preview.vercel.app", "");
  expect(preview.addEventListener).not.toHaveBeenCalled();
  expect(preview.window.dataLayer).toHaveLength(0);
});

it("accepts authored campaign labels and strips private query values", () => {
  const origin = "https://www.ayu-sh-kr.com";
  const {window} = bootstrap(origin, "?utm_source=linkedin&utm_campaign=portfolio_bio&token=secret");
  expect(window.dataLayer[1][2]).toMatchObject({
    campaign_source: "linkedin", campaign_medium: "social", campaign_name: "portfolio_bio",
    page_location: origin + "/subscription/verify", send_page_view: false, client_storage: "none",
  });
  const unknown = bootstrap(origin, "?utm_source=linkedin&utm_campaign=secret");
  expect(JSON.stringify(unknown.window.dataLayer)).not.toContain("secret");
});
