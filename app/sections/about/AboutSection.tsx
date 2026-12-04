"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Camera } from "lucide-react";
import Image from "next/image";

type HobbyKey = "blacksmithing" | "woodworking" | "hiking" | "photography" | "default";

type Hobby = {
  key: HobbyKey;
  label: string;
  img: string; // public/ path, e.g. "/images/about/blacksmithing.jpg"
  alt: string;
  emoji: string;
};

const HOBBIES: Hobby[] = [
  { key: "photography", label: "Photography", img: "/images/about/photography.webp", alt: "Chloe taking a photo out on a hike.", emoji: "📷" },
  { key: "default", label: "Default", img: "/images/about/chloe-nibali-calgary-software-developer.jpeg", alt: "Chloe portrait photo.", emoji: "🙂" },
  { key: "blacksmithing", label: "Blacksmithing", img: "/images/about/blacksmithing.webp", alt: "Chloe at the forge, working hot steel.", emoji: "⚒️" },
  { key: "woodworking", label: "Woodworking", img: "/images/about/woodworking.webp", alt: "Chloe turning a bowl on the wood lathe.", emoji: "🪵" },
  { key: "hiking", label: "Hiking", img: "/images/about/hiking.webp", alt: "Chloe hiking with mountains and waterfall in the background.", emoji: "🥾" },
];

const hobbyOrder: HobbyKey[] = ["default", "blacksmithing", "woodworking", "hiking", "photography"];

const AboutSection: React.FC = () => {
  const [active, setActive] = useState<HobbyKey>("default");
  const prefersReducedMotion = useReducedMotion();

  const idx = hobbyOrder.indexOf(active);
  const next = useCallback(() => setActive(hobbyOrder[(idx + 1) % hobbyOrder.length]), [idx]);
  const prev = useCallback(() => setActive(hobbyOrder[(idx - 1 + hobbyOrder.length) % hobbyOrder.length]), [idx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const current = HOBBIES.find((h) => h.key === active)!;

  return (
    <section id="about" className="border-t border-white/10 py-20 sm:py-24">
      <div className="section-wrap">
        <header className="mb-10 max-w-3xl">
          <p className="section-kicker mb-4">The person behind the systems</p>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            A mechanic&apos;s mindset.<br className="hidden sm:block" /> A software-sized toolkit.
          </h2>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left: copy */}
          <div>
            <div className="surface-card mb-7 p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                Current role <span className="mx-1 text-slate-600">/</span> April 2026—Present
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">Software Developer at ZeroSound</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Building software for industrial active noise control systems across device
                communication and telemetry, Go services, Protocol Buffers/gRPC, and a Bun/TypeScript
                frontend. My work also includes role-based access control, event-driven behavior, and alerting.
              </p>
            </div>

            <p className="text-lg leading-relaxed text-slate-200">
              Before software, I was a Harley-Davidson mechanic, doing custom electrical work, performance
              tuning and helping build custom motorcycles. I was always drawn to how every part works together toward
              a common goal. I didn&apos;t have the words for it then, but I was already a systems thinker.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Software became another way to work on those puzzles. I still love finding the best “wiring,”
              tuning for performance, and making all the pieces fit.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-400">
              I enjoy working across disciplines: asking questions to understand what people need and finding
              shared language with non-technical partners and technical specialists alike. My mechanic background
              helps me explain complex ideas through familiar analogies. I like owning features end to end and designing 
              them to evolve as requirements change.
            </p>

            {/* Hobby chips */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-slate-400">
                <Camera className="h-4 w-4 text-[var(--accent)]" aria-hidden />
                <span>psst… click a hobby ↓</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {HOBBIES.filter((h) => h.key !== "default").map((h) => {
                  const activeBtn = active === h.key;
                  return (
                    <button
                      key={h.key}
                      type="button"
                      onClick={() => setActive(h.key)}
                      aria-pressed={activeBtn}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors
                        ${activeBtn ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]" : "border-white/10 text-slate-300 hover:border-white/30 hover:bg-white/5"}`}
                    >
                      <span aria-hidden className="text-base">{h.emoji}</span>
                      <span className="sr-only">{h.label} photo</span>
                      <span aria-hidden>{h.label}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setActive("default")}
                  aria-pressed={active === "default"}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors
                    ${active === "default" ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]" : "border-white/10 text-slate-300 hover:border-white/30 hover:bg-white/5"}`}
                >
                  <span aria-hidden className="text-base">🔄</span>
                  <span className="sr-only">Reset to portrait</span>
                  <span aria-hidden>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: photo switcher (Next/Image + motion wrapper) */}
          <div className="relative mx-auto w-full max-w-md">
            <div
              className="surface-card overflow-hidden p-2"
              aria-live="polite"
            >
              {/* Make this div the aspect-ratio & positioning context for fill images */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.key}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.img}
                      alt={current.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                      priority={current.key === "default"}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-slate-500">
              {active === "default" ? "Chloe" : `${current.emoji} ${current.label}`}
              <span className="sr-only"> photo selected.</span>
            </div>

            {/* <div className="mt-1 text-xs text-slate-400">Tip: use ← / → to switch photos.</div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;