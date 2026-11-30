import { allLessons, careerGuides, challenges, phases, projects } from "./index";
import { stepHref, stepsFor } from "./steps";

/** Every valid content URL. Used by the proxy to answer unknown slugs with a real 404. */
export const knownPaths = new Set<string>([
  ...phases.map((p) => `/learn/${p.slug}`),
  ...allLessons.map((l) => `/learn/${l.phase.slug}/${l.slug}`),
  ...allLessons.flatMap((l) => stepsFor(l).map((s) => stepHref(l, s))),
  ...projects.map((p) => `/projects/${p.slug}`),
  ...challenges.map((c) => `/challenges/${c.slug}`),
  ...careerGuides.map((g) => `/career/${g.slug}`),
  "/career/companies",
]);
