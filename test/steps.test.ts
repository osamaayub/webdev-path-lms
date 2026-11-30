import { describe, expect, it } from "vitest";
import { allLessons, challengesFor } from "@/content";
import { knownPaths } from "@/content/routes";
import { stepHref, stepKey, stepsFor } from "@/content/steps";
import { videosFor } from "@/content/videos";

describe("lesson steps", () => {
  it("start with the overview and end with the quiz", () => {
    for (const l of allLessons) {
      const steps = stepsFor(l);
      expect(steps[0].kind).toBe("overview");
      expect(steps[0].slug).toBe("");
      expect(steps.at(-1)?.kind).toBe("quiz");
    }
  });

  it("include the week's video and every challenge for that week", () => {
    for (const l of allLessons) {
      const kinds = stepsFor(l).map((s) => s.kind);
      expect(kinds.filter((k) => k === "video")).toHaveLength(videosFor(`${l.phase.slug}/${l.slug}`).length);
      expect(kinds.filter((k) => k === "challenge")).toHaveLength(challengesFor(l.phase.slug, l.slug).length);
    }
  });

  it("give every week at least two videos, each listed once", () => {
    for (const l of allLessons) expect(videosFor(`${l.phase.slug}/${l.slug}`).length).toBeGreaterThanOrEqual(2);
    const ids = allLessons.flatMap((l) => videosFor(`${l.phase.slug}/${l.slug}`).map((v) => v.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("have unique keys and known URLs", () => {
    const keys = allLessons.flatMap((l) => stepsFor(l).map((s) => stepKey(l, s)));
    expect(new Set(keys).size).toBe(keys.length);
    for (const l of allLessons) for (const s of stepsFor(l)) expect(knownPaths.has(stepHref(l, s))).toBe(true);
  });
});
