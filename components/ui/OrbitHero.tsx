"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

export interface OrbitCard {
  src: string;
  label: string;
  ratio?: number;
  href?: string;
}

export interface OrbitHeroProps {
  title: string;
  primaryLabel: string;
  primaryHref: string;
  cards: OrbitCard[];
  subtitle?: string;
  eyebrow?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

function formatRatio(ratio: number): string {
  const rounded = Math.round(ratio * 100) / 100;
  if (Math.abs(rounded - 1.5) < 0.02) return "3:2";
  if (Math.abs(rounded - 1.33) < 0.02) return "4:3";
  if (Math.abs(rounded - 1.78) < 0.03) return "16:9";
  if (Math.abs(rounded - 0.75) < 0.02) return "3:4";
  if (Math.abs(rounded - 0.8) < 0.02) return "4:5";
  if (Math.abs(rounded - 1) < 0.02) return "1:1";
  return `${rounded}:1`;
}

export function OrbitHero({
  title,
  primaryLabel,
  primaryHref,
  cards,
  subtitle = "Real-time spatial planes, physically based materials, and launch visuals engineered for zero-latency web.",
  eyebrow = "USEPLANES · SPATIAL STUDIO",
  secondaryLabel,
  secondaryHref,
  className = "",
}: OrbitHeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [orbitAngle, setOrbitAngle] = useState(0);

  const safeCards = useMemo(
    () =>
      cards.length > 0
        ? cards
        : [{ src: "/work/launch.webp", label: "Launch film", ratio: 1.5 }],
    [cards]
  );

  // Subtle continuous orbital rotation when not paused and multiple cards exist
  useEffect(() => {
    if (isPaused || safeCards.length <= 1) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setOrbitAngle((prev) => (prev + dt * 0.22) % (Math.PI * 2));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused, safeCards.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsPaused(false);
  };

  const focusCard = (idx: number) => {
    setActiveIndex(idx);
    if (safeCards.length > 1) {
      const targetAngle = -((idx / safeCards.length) * Math.PI * 2);
      setOrbitAngle(targetAngle);
    }
  };

  return (
    <section
      className={`relative min-h-[92vh] w-full overflow-hidden bg-[#09090b] text-zinc-100 flex items-center ${className}`}
    >
      {/* Subtle architectural studio lighting & hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 72% 45%, rgba(245, 158, 11, 0.09), transparent 65%), radial-gradient(ellipse 55% 45% at 25% 75%, rgba(148, 163, 184, 0.07), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left column: Editorial headline & CTA */}
        <div className="flex flex-col items-start lg:col-span-5">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            {eyebrow}
          </div>

          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.03]">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
              {subtitle}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-all duration-200 hover:bg-amber-300 hover:shadow-[0_0_30px_rgba(252,211,77,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{primaryLabel}</span>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center rounded-full border border-white/15 px-5 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>

          {/* Interactive Orbit Plane Selector */}
          {safeCards.length > 1 && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6 w-full max-w-md">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Planes
              </span>
              {safeCards.map((card, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`${card.label}-${idx}`}
                    type="button"
                    onClick={() => {
                      setIsPaused(true);
                      focusCard(idx);
                    }}
                    className={`rounded-full px-3 py-1 font-mono text-xs transition-all ${
                      isActive
                        ? "bg-white/15 text-white ring-1 ring-white/25"
                        : "text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-300"
                    }`}
                  >
                    0{idx + 1} · {card.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right column: 3D Orbital Stage */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={handlePointerLeave}
          className="relative flex h-[430px] w-full items-center justify-center sm:h-[520px] lg:col-span-7 lg:h-[580px]"
          style={{ perspective: "1400px" }}
        >
          {/* Tilted Orbital Ring Guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-white/[0.08] sm:h-[440px] sm:w-[440px] lg:h-[500px] lg:w-[500px]"
            style={{
              transform: `rotateX(${68 + tilt.y * -4}deg) rotateY(${
                tilt.x * 5
              }deg)`,
              transition: "transform 240ms ease-out",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-dashed border-amber-400/20 sm:h-[290px] sm:w-[290px]"
            style={{
              transform: `rotateX(${68 + tilt.y * -4}deg) rotateY(${
                tilt.x * 5
              }deg)`,
              transition: "transform 240ms ease-out",
            }}
          />

          {/* Orbital Cards */}
          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {safeCards.map((card, idx) => {
              const count = safeCards.length;
              const ratio = card.ratio ?? 1.5;
              const theta =
                count === 1 ? 0 : orbitAngle + (idx / count) * Math.PI * 2;

              // Elliptical orbital coordinates
              const radiusX = count === 1 ? 0 : 175;
              const radiusZ = count === 1 ? 0 : 120;
              const x = Math.sin(theta) * radiusX + tilt.x * 18;
              const z = Math.cos(theta) * radiusZ;
              const y = Math.sin(theta * 2) * (count === 1 ? 0 : 14) + tilt.y * 14;

              // Depth normalization [0..1]
              const depth = count === 1 ? 1 : (z + radiusZ) / (2 * radiusZ);
              const scale = count === 1 ? 1 : 0.72 + depth * 0.28;
              const opacity = count === 1 ? 1 : 0.48 + depth * 0.52;
              const zIndex = Math.round(depth * 100);

              // Compute responsive card width from aspect ratio so portrait & landscape feel balanced
              const baseWidth = ratio >= 1.2 ? 340 : ratio >= 0.95 ? 275 : 235;
              const rotateY = count === 1 ? tilt.x * 8 : Math.sin(theta) * -14 + tilt.x * 6;
              const rotateX = count === 1 ? tilt.y * -6 : tilt.y * -5;

              const cardInner = (
                <div
                  className="group relative overflow-hidden rounded-2xl border border-white/15 bg-zinc-900/90 shadow-[0_30px_80px_rgba(0,0,0,0.7)] backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-amber-300/45"
                  style={{
                    width: `min(82vw, ${baseWidth}px)`,
                    aspectRatio: `${ratio}`,
                  }}
                >
                  <img
                    src={card.src}
                    alt={card.label}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Specular top highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-white/[0.06]"
                  />

                  {/* Card metadata bar */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-amber-300/90">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium tracking-tight text-white">
                        {card.label}
                      </span>
                    </div>
                    <span className="rounded-full border border-white/15 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur-sm">
                      {formatRatio(ratio)}
                    </span>
                  </div>
                </div>
              );

              return (
                <div
                  key={`${card.src}-${idx}`}
                  onClick={() => focusCard(idx)}
                  className="absolute cursor-pointer will-change-transform"
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(
                      1
                    )}px, ${z.toFixed(1)}px) scale(${scale.toFixed(
                      3
                    )}) rotateY(${rotateY.toFixed(1)}deg) rotateX(${rotateX.toFixed(
                      1
                    )}deg)`,
                    transition: isPaused
                      ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease"
                      : "opacity 200ms ease",
                  }}
                >
                  {card.href ? (
                    <Link href={card.href} className="block">
                      {cardInner}
                    </Link>
                  ) : (
                    cardInner
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
