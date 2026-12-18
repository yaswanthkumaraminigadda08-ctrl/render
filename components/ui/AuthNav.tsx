"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AuthNav() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
      setLoaded(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
      setLoaded(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setEmail(null);
    router.refresh();
  };

  if (!loaded) {
    return (
      <Link
        href="/login"
        className="rounded-full border border-white/15 px-3.5 py-1.5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
      >
        Sign in
      </Link>
    );
  }

  if (email) {
    return (
      <div className="flex items-center gap-3">
        <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
          {email}
        </span>
        <button
          type="button"
          onClick={handleSignOut}
          className="rounded-full border border-white/15 px-3.5 py-1.5 text-zinc-200 transition-colors hover:border-amber-300/40 hover:text-white cursor-pointer"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="rounded-full border border-white/15 px-3.5 py-1.5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
    >
      Sign in
    </Link>
  );
}
