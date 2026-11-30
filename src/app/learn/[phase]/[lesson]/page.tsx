import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { notFound } from "next/navigation";
import { allLessons, getLesson } from "@/content";
import { stepsFor } from "@/content/steps";
import { LessonPlayer } from "@/features/player/components/lesson-player";

// Every URL is prerendered by generateStaticParams, so pages are served from the CDN.
// Skip the dev-time "instant navigation" check, which flags the params read below.
export const instant = false;

export function generateStaticParams() {
  return allLessons.map((l) => ({ phase: l.phase.slug, lesson: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[phase]/[lesson]">): Promise<Metadata> {
  const { phase, lesson } = await params;
  const found = getLesson(phase, lesson);
  if (!found) return {};
  return pageMetadata({ title: `Week ${found.lesson.week}: ${found.lesson.title}`, description: found.lesson.summary, path: `/learn/${phase}/${lesson}`, image: `/og/lesson/${phase}/${lesson}` });
}

/** The week's first lesson (overview), shown in the course player. */
export default async function LessonPage({ params }: PageProps<"/learn/[phase]/[lesson]">) {
  const { phase, lesson } = await params;
  const found = getLesson(phase, lesson);
  if (!found) notFound();
  return <LessonPlayer lesson={found.lesson} step={stepsFor(found.lesson)[0]} />;
}
