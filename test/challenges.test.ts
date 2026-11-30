import { describe, expect, it } from "vitest";
import { careerGuides, challenges, companies, getLesson, interviewQuestions, phases } from "@/content";
import { RUNTIME, buildPlaygroundDocument, buildTestDocument } from "@/features/code/sandbox";

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (...args: string[]) => (...a: unknown[]) => Promise<unknown>;

/** Runs code plus one test expression the same way the sandbox does, and returns whether it passed. */
async function passes(code: string, call: string, expected: unknown) {
  const run = new AsyncFunction("expected", `${RUNTIME}\n${code}\nreturn __eq(await (async () => (${call}\n))(), expected);`);
  try {
    return (await run(expected)) === true;
  } catch {
    return false;
  }
}

describe("coding challenges", () => {
  it("have unique slugs and point at real lessons", () => {
    expect(new Set(challenges.map((c) => c.slug)).size).toBe(challenges.length);
    for (const c of challenges) {
      expect(phases.some((p) => p.slug === c.phaseSlug)).toBe(true);
      expect(getLesson(c.phaseSlug, c.lessonSlug)).toBeDefined();
      expect(c.tests.length).toBeGreaterThanOrEqual(2);
      expect(c.hints.length).toBeGreaterThan(0);
    }
  });

  it("every solution passes all of its tests", async () => {
    for (const c of challenges) {
      for (const t of c.tests) {
        expect(await passes(c.solution, t.call, t.expected), `${c.slug}: ${t.label ?? t.call}`).toBe(true);
      }
    }
  });

  it("no starter code passes every test (each challenge needs real work)", async () => {
    // Unfinished starters can leave a test's rejected promise unhandled (the browser logs it).
    const ignore = () => {};
    process.on("unhandledRejection", ignore);
    try {
      for (const c of challenges) {
        const results = await Promise.all(c.tests.map((t) => passes(c.starter, t.call, t.expected)));
        expect(results.every(Boolean), c.slug).toBe(false);
      }
      await new Promise((r) => setTimeout(r, 20));
    } finally {
      process.off("unhandledRejection", ignore);
    }
  });
});

describe("sandbox runtime", () => {
  const eq = new Function(`${RUNTIME}; return __eq;`)() as (a: unknown, b: unknown) => boolean;
  const fmt = new Function(`${RUNTIME}; return __fmt;`)() as (v: unknown, d?: number) => string;

  it("compares deeply, with a tolerance for floating point", () => {
    expect(eq({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(true);
    expect(eq([1, 2], [2, 1])).toBe(false);
    expect(eq(0.1 + 0.2, 0.3)).toBe(true);
    expect(eq({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    expect(eq(NaN, NaN)).toBe(true);
    expect(eq("1", 1)).toBe(false);
  });

  it("formats values readably", () => {
    expect(fmt({ a: "x", b: [1, null] }, 1)).toBe('{ a: "x", b: [1, null] }');
    expect(fmt(undefined)).toBe("undefined");
  });

  it("keeps learner code from breaking out of its script element", () => {
    const doc = buildTestDocument('const s = "</script><img src=x onerror=alert(1)>";', [{ call: "s", expected: "" }], "t");
    expect(doc).not.toContain("</script><img");
    expect(buildPlaygroundDocument({ html: "", css: "</style><script>x</script>", js: "" }, "t")).not.toContain("</style><script>");
  });

  it("escapes the token and test labels as JSON", () => {
    const doc = buildTestDocument("", [{ call: "1", expected: "</script>", label: "<b>" }], 'a"b');
    expect(doc).toContain('"a\\"b"');
    expect(doc).not.toContain('"</script>"');
  });
});

describe("career content", () => {
  it("has guides with steps, checklists and https links", () => {
    expect(new Set(careerGuides.map((g) => g.slug)).size).toBe(careerGuides.length);
    for (const g of careerGuides) {
      expect(g.steps.length).toBeGreaterThanOrEqual(3);
      for (const s of g.steps) expect(s.checklist.length).toBeGreaterThan(0);
      for (const r of g.resources) expect(r.url).toMatch(/^https:\/\//);
    }
    for (const c of companies) expect(c.url).toMatch(/^https:\/\//);
    expect(interviewQuestions.length).toBeGreaterThanOrEqual(25);
  });
});
