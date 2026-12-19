"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { createClient } from "@/lib/supabase/client";

/** Lets a signed-in reader choose to get an email each time a new Shot is posted. */
export function ShotsEmailToggle({ guestPrompt = true }: { guestPrompt?: boolean }) {
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data }) => {
      const id = data.user?.id ?? null;
      setUserId(id);
      if (!id) return;
      const { data: row } = await supabase.from("shots_email_optins").select("user_id").eq("user_id", id).maybeSingle();
      setOn(!!row);
    });
  }, []);

  if (userId === undefined) return null;
  if (!userId) {
    if (!guestPrompt) return null;
    return (
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        <Link href="/productshot/login" className="text-accent hover:underline">
          Sign in
        </Link>{" "}
        to get each new Shot by email.
      </p>
    );
  }

  async function toggle(next: boolean) {
    setBusy(true);
    const supabase = createClient();
    const { error } = next
      ? await supabase.from("shots_email_optins").insert({ user_id: userId })
      : await supabase.from("shots_email_optins").delete().eq("user_id", userId);
    if (!error) {
      setOn(next);
      track("shots_email_optin", { on: next });
    }
    setBusy(false);
  }

  return (
    <label className="mt-4 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
      <input type="checkbox" checked={on} disabled={busy} onChange={(e) => toggle(e.target.checked)} className="h-4 w-4 accent-teal-600" />
      Email me when a new Shot is posted, about once a week. You can turn this off here any time.
    </label>
  );
}
