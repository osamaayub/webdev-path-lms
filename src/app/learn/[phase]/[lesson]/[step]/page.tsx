import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { notFound } from "next/navigation";
import { allLessons, getLesson } from "@/content";
import { stepsFor } from "@/content/steps";
import { LessonPlayer } from "@/features/player/components/lesson-player";

export const instant = false;

export function generateStaticParams() {
  return allLessons.flatMap((l) => stepsFor(l).filter((s) => s.slug).map((s) => ({ phase: l.phase.slug, lesson: l.slug, step: s.slug })));
}

async function find(params: PageProps<"/learn/[phase]/[lesson]/[step]">["params"]) {
  const { phase, lesson, step } = await params;
  const found = getLesson(phase, lesson);
  const s = found && stepsFor(found.lesson).find((x) => x.slug && x.slug === step);
  return found && s ? { lesson: found.lesson, step: s } : undefined;
}

export async function generateMetadata({ params }: PageProps<"/learn/[phase]/[lesson]/[step]">): Promise<Metadata> {
  const f = await find(params);
  if (!f) return {};
  return pageMetadata({
    title: `${f.step.title} · Week ${f.lesson.week}`,
    description: f.step.kind === "video" ? `Video lesson for week ${f.lesson.week}, ${f.lesson.title}. ${f.lesson.summary}` : f.lesson.summary,
    path: `/learn/${f.lesson.phase.slug}/${f.lesson.slug}/${f.step.slug}`,
    image: `/og/lesson/${f.lesson.phase.slug}/${f.lesson.slug}`,
  });
}

export default async function StepPage({ params }: PageProps<"/learn/[phase]/[lesson]/[step]">) {
  const f = await find(params);
  if (!f) notFound();
  return <LessonPlayer lesson={f.lesson} step={f.step} />;
}
