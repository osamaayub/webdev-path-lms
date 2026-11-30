import { challengesFor } from "./challenges";
import type { LessonRef } from "./index";
import { videoFor } from "./videos";

/**
 * Each week is split into short lessons, played one after another like a video course:
 * overview, video, key concepts, practice, coding challenges, build and the quiz.
 * Built from the week's content, so adding a video or a challenge adds a lesson automatically.
 */
export type StepKind = "overview" | "video" | "concepts" | "practice" | "challenge" | "build" | "quiz";

export type LessonStep = {
  /** URL segment. The overview has no segment: it lives at the week URL. */
  slug: string;
  kind: StepKind;
  title: string;
  minutes: number;
  /** For challenge steps. */
  challengeSlug?: string;
};

export function stepsFor(lesson: LessonRef): LessonStep[] {
  const id = `${lesson.phase.slug}/${lesson.slug}`;
  const video = videoFor(id);
  const challenges = challengesFor(lesson.phase.slug, lesson.slug);
  const steps: LessonStep[] = [{ slug: "", kind: "overview", title: "Overview: what you'll learn", minutes: 3 }];
  if (video) steps.push({ slug: "video", kind: "video", title: video.title, minutes: video.minutes });
  steps.push({ slug: "concepts", kind: "concepts", title: "Key concepts and reading", minutes: 45 });
  steps.push({ slug: "practice", kind: "practice", title: "Hands-on practice", minutes: 60 });
  for (const c of challenges) steps.push({ slug: `challenge-${c.slug}`, kind: "challenge", title: `Challenge: ${c.title}`, minutes: c.minutes, challengeSlug: c.slug });
  steps.push({ slug: "build", kind: "build", title: "Build it", minutes: 120 });
  steps.push({ slug: "quiz", kind: "quiz", title: "Weekly quiz", minutes: 10 });
  return steps;
}

export const stepHref = (lesson: { phase: { slug: string }; slug: string }, step: { slug: string }) =>
  `/learn/${lesson.phase.slug}/${lesson.slug}${step.slug ? `/${step.slug}` : ""}`;

/** Key used to remember a finished step: "<phase>/<lesson>/<step>" ("overview" for the first one). */
export const stepKey = (lesson: { phase: { slug: string }; slug: string }, step: { slug: string }) =>
  `${lesson.phase.slug}/${lesson.slug}/${step.slug || "overview"}`;
