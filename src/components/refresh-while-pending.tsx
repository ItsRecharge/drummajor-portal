"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Library uploads sync to Drive in the background, so a server-rendered page
// would show "Uploading…" until a manual reload. While anything on the page is
// still pending, re-fetch the server components every few seconds; stops once
// nothing is pending (the next render passes pending=false) or after a cap.
const INTERVAL_MS = 3000;
const MAX_MS = 3 * 60 * 1000;

export function RefreshWhilePending({ pending }: { pending: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (!pending) return;
    const started = Date.now();
    const timer = setInterval(() => {
      if (Date.now() - started > MAX_MS) return clearInterval(timer);
      router.refresh();
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [pending, router]);
  return null;
}
