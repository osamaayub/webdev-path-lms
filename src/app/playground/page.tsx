import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { Badge, HeaderCard, PageBar } from "@/components/page-parts";
import { Playground } from "@/features/code/components/playground";

export const metadata: Metadata = pageMetadata({
  title: "Code playground",
  description: "Write HTML, CSS and JavaScript in the browser with a live preview and console. No setup, saved as you type.",
  path: "/playground",
});

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-[1300px]">
      <PageBar trail={[{ href: "/learn", label: "My course" }, { label: "Playground" }]} badge={<Badge>HTML · CSS · JavaScript</Badge>} />
      <HeaderCard icon="terminal" title="Code playground" subtitle="Try an idea from a lesson without installing anything. The preview updates as you type, console.log shows up below it, and your code is saved in this browser. Download it as index.html when you're ready to put it on GitHub." />
      <div className="mt-6">
        <Playground />
      </div>
    </div>
  );
}
