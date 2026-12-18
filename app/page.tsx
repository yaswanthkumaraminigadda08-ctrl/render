import Link from "next/link";
import { OrbitHero } from "@/components/ui/OrbitHero";
import { AuthNav } from "@/components/ui/AuthNav";

const HERO_CARDS = [
  { src: "/work/launch.webp", label: "Launch film", ratio: 1.5, href: "/work" },
  { src: "/work/spatial-rig.jpg", label: "Spatial rig", ratio: 0.75, href: "/work" },
  { src: "/work/material-study.jpg", label: "Material study", ratio: 1, href: "/work" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#09090b]/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link
            href="/"
            className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-white"
          >
            useplanes
          </Link>
          <nav className="flex items-center gap-6 text-xs text-zinc-400">
            <Link href="/work" className="transition-colors hover:text-white">
              Work
            </Link>
            <AuthNav />
          </nav>
        </div>
      </header>

      <main className="pt-14">
        <OrbitHero
          title="Renders that stop the scroll"
          primaryLabel="See the work"
          primaryHref="/work"
          cards={HERO_CARDS}
        />

        <section className="mx-auto max-w-7xl border-t border-white/10 px-6 py-16 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/90">
                01 / Spatial Planes
              </p>
              <h2 className="mt-2 text-lg font-medium text-white">
                Aspect-accurate framing
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Every card in OrbitHero honors its exact optical ratio—from 3:2
                launch stills to 3:4 vertical studies.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/90">
                02 / Interactive Depth
              </p>
              <h2 className="mt-2 text-lg font-medium text-white">
                Pointer-reactive orbit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Smooth 3D orbital drift pauses automatically on hover or reduced
                motion, letting visitors inspect each plane.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/90">
                03 / Zero Bloat
              </p>
              <h2 className="mt-2 text-lg font-medium text-white">
                Drop-in React component
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Pure CSS 3D transforms and requestAnimationFrame—no heavy WebGL
                bundle required to ship crisp product visuals.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
