import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export function AuthNav() {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setLoaded(true);
      return;
    }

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
    if (!supabase) return;
    await supabase.auth.signOut();
    setEmail(null);
    navigate("/");
  };

  if (!loaded) {
    return (
      <Link
        to="/login"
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
      to="/login"
      className="rounded-full border border-white/15 px-3.5 py-1.5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
    >
      Sign in
    </Link>
  );
}
