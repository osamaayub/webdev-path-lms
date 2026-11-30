import { ogImage } from "@/config/og";

// Share images are plain routes (not opengraph-image files) so every page can point at the
// right one from its metadata, including lesson pages nested under a week.
export function GET() {
  return ogImage({ eyebrow: "Free · open source", title: "Stop collecting tutorials. Start shipping projects.", subtitle: "24 weeks · 81 videos · 19 coding challenges · 6 portfolio projects" });
}
