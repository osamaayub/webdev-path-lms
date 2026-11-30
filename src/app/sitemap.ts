import type { MetadataRoute } from "next";
import { allLessons, careerGuides, challenges, phases, projects } from "@/content";
import { stepHref, stepsFor } from "@/content/steps";
import { site } from "@/config/site";

// Every public page, including each video lesson (they have their own content).
// Account pages (sign-in, submissions, certificate, admin) are left out and marked noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  const lastModified = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: u(path), lastModified, changeFrequency, priority });
  return [
    entry("/", 1, "weekly"),
    entry("/learn", 0.9, "weekly"),
    entry("/projects", 0.9),
    entry("/challenges", 0.8),
    entry("/videos", 0.8, "weekly"),
    entry("/quizzes", 0.6),
    entry("/playground", 0.6),
    entry("/career", 0.8),
    entry("/career/companies", 0.6),
    entry("/sign-up", 0.4),
    entry("/security", 0.3),
    ...phases.map((p) => entry(`/learn/${p.slug}`, 0.8)),
    ...allLessons.map((l) => entry(`/learn/${l.phase.slug}/${l.slug}`, 0.7)),
    ...allLessons.flatMap((l) => stepsFor(l).filter((s) => s.kind === "video").map((s) => entry(stepHref(l, s), 0.6))),
    ...projects.map((p) => entry(`/projects/${p.slug}`, 0.7)),
    ...challenges.map((c) => entry(`/challenges/${c.slug}`, 0.6)),
    ...careerGuides.map((g) => entry(`/career/${g.slug}`, 0.7)),
  ];
}
