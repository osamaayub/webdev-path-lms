import { describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { breadcrumbs, pageMetadata } from "@/config/seo";
import { callAction } from "@/lib/call-action";

describe("SEO", () => {
  it("gives each page its own canonical URL and share title", () => {
    const m = pageMetadata({ title: "Coding challenges", description: "Write code.", path: "/challenges" });
    expect(m.alternates?.canonical).toBe("/challenges");
    expect(m.openGraph).toMatchObject({ url: "/challenges", title: "Coding challenges | WebDev Path", description: "Write code." });
    expect(m.robots).toBeUndefined();
    expect(pageMetadata({ title: "x", description: "y", path: "/submissions", noindex: true }).robots).toEqual({ index: false, follow: true });
  });

  it("builds breadcrumbs that start at Home with absolute URLs", () => {
    const b = breadcrumbs([["Career hub", "/career"]]);
    expect(b.itemListElement.map((i) => i.name)).toEqual(["Home", "Career hub"]);
    expect(b.itemListElement[1]).toMatchObject({ position: 2 });
    expect(b.itemListElement[1].item).toMatch(/^https?:\/\/.+\/career$/);
  });

  it("lists public pages and video lessons in the sitemap, but not account pages", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    expect(urls).toContain("/");
    expect(urls).toContain("/learn/javascript/js-basics");
    expect(urls).toContain("/learn/javascript/js-basics/video-2");
    expect(urls).toContain("/challenges/fizzbuzz");
    for (const p of ["/submissions", "/certificate", "/sign-in", "/admin"]) expect(urls).not.toContain(p);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("keeps account pages and the API out of crawlers", () => {
    const rules = robots().rules;
    const disallow = (Array.isArray(rules) ? rules[0] : rules).disallow;
    expect(disallow).toEqual(expect.arrayContaining(["/admin", "/api/", "/submissions"]));
  });
});

describe("callAction", () => {
  it("passes results through", async () => {
    expect(await callAction(async () => ({ ok: true as const, data: 1 }))).toEqual({ ok: true, data: 1 });
  });

  it("turns a failed request into a readable error instead of throwing", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await callAction(async () => {
      throw new TypeError("Failed to fetch");
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error).toMatch(/server|offline/i);
  });
});
