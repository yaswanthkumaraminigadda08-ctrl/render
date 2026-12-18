import { Link } from "react-router-dom";

const ARCHIVE = [
  {
    src: "/work/launch.webp",
    label: "Launch film",
    ratio: "3:2",
    client: "Kestrel Audio",
    year: "2026",
    notes: "Anodized titanium & smoked glass hero sequence.",
  },
  {
    src: "/work/spatial-rig.jpg",
    label: "Spatial rig",
    ratio: "3:4",
    client: "Monolith Labs",
    year: "2026",
    notes: "Translucent acoustic fins with copper caustics.",
  },
  {
    src: "/work/material-study.jpg",
    label: "Material study",
    ratio: "1:1",
    client: "Vesper Optics",
    year: "2026",
    notes: "Milled obsidian plinth & dichroic prism refraction.",
  },
];

export function WorkPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <header className="border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link
            to="/"
            className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-white"
          >
            useplanes
          </Link>
          <Link
            to="/"
            className="font-mono text-xs text-zinc-400 transition-colors hover:text-white"
          >
            ← Back to OrbitHero
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/90">
            Selected Archive
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Work that holds attention.
          </h1>
          <p className="mt-4 text-base text-zinc-400">
            Every frame from the OrbitHero stage, presented at full scale.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {ARCHIVE.map((item, idx) => (
            <article
              key={item.src}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <div
                className="relative overflow-hidden bg-zinc-950"
                style={{ aspectRatio: "4 / 3" }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span>
                      0{idx + 1} · {item.client}
                    </span>
                    <span>
                      {item.ratio} · {item.year}
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-medium text-white">
                    {item.label}
                  </h2>
                  <p className="mt-1.5 text-sm text-zinc-400">{item.notes}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
