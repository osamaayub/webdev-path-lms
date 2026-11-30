"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { setStepDone, useStepDone, type StepRef } from "../step-progress";

type Nav = { href: string; title: string } | null;

/** Previous / complete / next controls under every lesson. Quiz and challenge lessons tick themselves. */
export function StepActions({ step, prev, next }: { step: StepRef; prev: Nav; next: Nav }) {
  const router = useRouter();
  const done = useStepDone()(step);
  const auto = step.kind === "quiz" || step.kind === "challenge";

  function completeAndContinue() {
    if (!auto) setStepDone(step.key, true);
    if (next) router.push(next.href);
  }

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-5">
      {prev ? (
        <Link href={prev.href} className="btn-secondary !py-2.5" title={prev.title}>
          <Icon name="back" size={16} /> Previous
        </Link>
      ) : <span />}
      <div className="ml-auto flex flex-wrap items-center gap-3">
        {!auto && (
          <button type="button" onClick={() => setStepDone(step.key, !done)} aria-pressed={done} className={`btn-secondary !py-2.5 ${done ? "!border-ok/50 !text-ok" : ""}`}>
            <Icon name="check" size={16} /> {done ? "Completed" : "Mark as complete"}
          </button>
        )}
        {next && (
          <button type="button" onClick={completeAndContinue} className="btn-primary !py-2.5" title={next.title}>
            {auto || done ? "Next lesson" : "Complete and continue"} <Icon name="arrow" size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
