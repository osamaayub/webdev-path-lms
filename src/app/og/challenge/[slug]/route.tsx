import { ogImage } from "@/config/og";
import { challenges, getChallenge } from "@/content";

export function generateStaticParams() {
  return challenges.map((c) => ({ slug: c.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const ch = getChallenge((await params).slug);
  if (!ch) return new Response("Not found", { status: 404 });
  return ogImage({ eyebrow: "Coding challenge", title: ch.title, subtitle: `${ch.level} · about ${ch.minutes} min · ${ch.skills.join(", ")}` });
}
