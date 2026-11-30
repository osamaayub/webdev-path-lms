import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Badge, HeaderCard, PageBar } from "@/components/page-parts";
import { site } from "@/config/site";
import { allLessons, lessonId } from "@/content";
import { videoSlug, videos, videosFor } from "@/content/videos";

export const metadata: Metadata = pageMetadata({
  title: "Video lessons",
  description: "81 free video lessons, 2 to 5 for every week of the WebDev Path course: HTML, CSS, JavaScript, React, Next.js, Node.js, databases and AI.",
  path: "/videos",
});

const weekOf = (v: { lessonId?: string }) => (v.lessonId ? (allLessons.find((l) => lessonId(l) === v.lessonId)?.week ?? 99) : 0);

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageBar trail={[{ href: "/learn", label: "My course" }, { label: "Video lessons" }]} badge={<Badge>{videos.length} videos</Badge>} />
      <HeaderCard icon="video" title="Video lessons" subtitle="Every week plays like a short video course: 2 to 5 focused videos, from WebDev Path and from great free teachers, each opening as its own lesson in the course player.">
        <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-4 !py-2 text-[15px]">Subscribe on YouTube <Icon name="external" size={14} /></a>
      </HeaderCard>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...videos].sort((a, b) => weekOf(a) - weekOf(b)).map((v) => {
          const lesson = v.lessonId ? allLessons.find((l) => lessonId(l) === v.lessonId) : undefined;
          const href = lesson ? `/learn/${lesson.phase.slug}/${lesson.slug}/${videoSlug(videosFor(v.lessonId!).findIndex((x) => x.id === v.id))}` : `https://www.youtube.com/watch?v=${v.id}`;
          const external = !lesson;
          return (
            <li key={v.id}>
              <Link href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="panel group block overflow-hidden hover:border-brand/50">
                <span className="relative block aspect-video bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail, allowed by CSP */}
                  <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-90 group-hover:opacity-100" />
                  <span className="absolute bottom-2 right-2 rounded-md bg-black/75 px-2 py-0.5 text-[13px] text-white">{v.minutes} min</span>
                </span>
                <span className="block p-4">
                  <span className="block font-semibold leading-snug">{v.title}</span>
                  <span className="mt-1 block text-[14px] text-muted">{lesson ? `Week ${lesson.week}: ${lesson.title}` : "Course intro"}</span>
                  <span className="mt-1 block text-[13px] text-muted">{v.creator ? `By ${v.creator}` : "WebDev Path"}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
