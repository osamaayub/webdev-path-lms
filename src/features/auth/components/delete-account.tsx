"use client";

import { useState } from "react";
import { useLearner } from "@/features/progress/store";
import { deleteAccountAction } from "../actions";

export function DeleteAccount() {
  const { state } = useLearner();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState<string | null>(null);
  if (!state.viewer) return null;

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex rounded-full bg-card px-6 py-3 font-semibold text-bad ring-2 ring-bad">
        Delete my account
      </button>
    );
  }
  return (
    <form
      action={async (f) => {
        setError(null);
        try {
          if (await deleteAccountAction(f)) window.location.assign("/?deleted=1");
          else setError("Your account wasn't deleted. Type DELETE exactly and try again.");
        } catch {
          setError("Couldn't reach the server, so nothing was deleted. Check your connection and try again.");
        }
      }}
      className="mt-5 rounded-2xl bg-card p-5"
    >
      <label htmlFor="confirm-delete" className="block font-semibold">Type DELETE to remove your account, progress, quiz attempts and submissions. This can&apos;t be undone.</label>
      <input id="confirm-delete" name="confirm" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" className="mt-3 w-full rounded-xl border-2 border-rule bg-card-2 px-4 py-3" />
      {error && <p role="alert" className="mt-3 rounded-xl bg-bad-soft px-4 py-2.5 text-[15px] text-bad">{error}</p>}
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="submit" disabled={typed !== "DELETE"} className="rounded-full bg-bad px-6 py-3 font-semibold text-white disabled:opacity-40">Delete everything</button>
        <button type="button" onClick={() => setOpen(false)} className="rounded-full px-6 py-3 font-semibold underline underline-offset-4">Cancel</button>
      </div>
    </form>
  );
}
