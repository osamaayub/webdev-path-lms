import { colorFor } from "@/config/theme";
import { ogImage } from "@/config/og";
import { allLessons, getLesson } from "@/content";

export function generateStaticParams() {
  return allLessons.map((l) => ({ phase: l.phase.slug, lesson: l.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ phase: string; lesson: string }> }) {
  const { phase, lesson } = await params;
  const found = getLesson(phase, lesson);
  if (!found) return new Response("Not found", { status: 404 });
  const l = found.lesson;
  return ogImage({ eyebrow: `Module ${l.phase.number} · Week ${l.week}`, title: l.title, subtitle: l.phase.title, accent: colorFor(l.phase.slug).line });
}
