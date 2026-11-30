import { ogImage } from "@/config/og";
import { careerGuides, getCareerGuide } from "@/content";

export function generateStaticParams() {
  return careerGuides.map((g) => ({ slug: g.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const g = getCareerGuide((await params).slug);
  if (!g) return new Response("Not found", { status: 404 });
  return ogImage({ eyebrow: "Career hub", title: g.title, subtitle: g.summary });
}
