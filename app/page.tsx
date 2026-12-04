"use client";
import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactForm from "./sections/contact/Contact";
import ProjectsSection from "./sections/projects/ProjectsSection";
import { motion, useReducedMotion } from "framer-motion";
import SkillsSection from "./sections/skills/SkillsSection";
import AboutSection from "./sections/about/AboutSection";

export default function Home() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.4 } }
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col">
      <Header />

      <main id="main-content" className="flex-grow flex flex-col pt-20 md:pt-24">
          {/* HERO SECTION */}
          <section
            id="home"
            className="relative flex items-center min-h-[calc(100svh-5rem)] overflow-hidden"
          >
            <div className="section-wrap grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
              <div>
                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.6 }}
                  className="section-kicker mb-7"
                >
                  Full-stack software developer
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.6 }}
                  className="max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
                >
                  I make complex systems{" "}
                  <span className="text-[var(--accent)]">work together.</span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.6 }}
                  className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl"
                >
                  From hardware and telemetry to cloud services and operator interfaces,
                  I build software that connects the pieces—and makes the whole system
                  dependable.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.6 }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <a
                    href="#projects"
                    className="inline-flex min-h-12 items-center rounded-full bg-[var(--accent)] px-6 font-semibold text-slate-950 transition hover:bg-white"
                  >
                    Explore selected work <span aria-hidden className="ml-2">↘</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-6 font-medium text-slate-200 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Get in touch
                  </a>
                </motion.div>

                <div className="mt-12 flex items-center gap-3 text-sm text-slate-400">
                  <span className="signal-beacon h-2.5 w-2.5 rounded-full bg-[var(--accent)]" aria-hidden />
                  <span>Software Developer at ZeroSound</span>
                  <span className="text-slate-600">/</span>
                  <span>Calgary, Canada</span>
                </div>
              </div>

              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className="surface-card signal-grid relative mx-auto w-full max-w-xl overflow-hidden p-6 sm:p-8"
                role="group"
                aria-label="A diagram showing software connecting hardware, cloud services, and operator interfaces"
              >
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--blue)]/10 blur-3xl" aria-hidden />
                <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">System map / 01</p>
                    <h2 className="mt-1 font-display text-lg font-medium text-white">One connected system</h2>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.65rem] text-[var(--accent)]">END TO END</span>
                </div>

                <div className="relative my-8 space-y-4">
                  <div className="absolute bottom-8 left-[1.2rem] top-8 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--blue)] to-transparent" aria-hidden />
                  {[
                    { number: "01", label: "Hardware", detail: "Devices · signals · telemetry", color: "text-[var(--accent)]" },
                    { number: "02", label: "Services", detail: "Go · APIs · event-driven logic", color: "text-[var(--blue)]" },
                    { number: "03", label: "Experience", detail: "TypeScript · operator tools · alerts", color: "text-white" },
                  ].map((node) => (
                    <div key={node.number} className="relative flex items-center gap-4 rounded-xl border border-white/10 bg-slate-950/70 p-4 backdrop-blur">
                      <span className={`z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-slate-900 font-mono text-xs ${node.color}`}>
                        {node.number}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">{node.label}</h3>
                        <p className="mt-0.5 text-sm text-slate-400">{node.detail}</p>
                      </div>
                      <span className="ml-auto hidden font-mono text-xs text-slate-600 sm:block">CONNECTED</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Go", "gRPC", "Linux", "Bun", "TypeScript"].map((item) => (
                    <span key={item} className="rounded-full bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300">{item}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="border-t border-white/10 py-20 sm:py-24">
            <div className="section-wrap grid gap-10">
              <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="section-kicker mb-4">Selected work</p>
                  <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                    Built for the real world.
                  </h2>
                </div>
                <p className="max-w-md text-slate-400">
                  A few systems I&apos;ve helped bring to life—from industrial controls
                  to tools that make complex decisions easier.
                </p>
              </header>
              <ProjectsSection />
            </div>
          </section>

          {/* Skills */}
          <SkillsSection />

          {/* About */}
          <AboutSection />

          {/* Contact */}
          <section id="contact" className="border-t border-white/10 py-20 sm:py-24">
            <div className="section-wrap grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="section-kicker mb-4">Open channel</p>
                <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Let&apos;s connect.
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-slate-400">
                  For professional inquiries, collaboration, or questions about
                  my work, get in touch.
                </p>
                <ul className="mt-7 grid gap-3 text-sm">
                  <li>
                    <a
                      className="text-slate-300 transition hover:text-[var(--accent)]"
                      href="https://github.com/Chloe-SD"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span aria-hidden>↗</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="text-slate-300 transition hover:text-[var(--accent)]"
                      href="https://www.linkedin.com/in/chloe-nibali/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn <span aria-hidden>↗</span>
                    </a>
                  </li>
                </ul>
              </div>
              <ContactForm />
            </div>
          </section>
      </main>

      <Footer />
    </div>
  );
}
