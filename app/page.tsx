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
    <div className="min-h-screen text-slate-200 flex flex-col bg-fixed-image">
      <div className="bg-slate-950 bg-opacity-70 min-h-screen flex flex-col">
        <Header />

        <main
          id="main-content"
          className="flex-grow flex flex-col pt-16 md:pt-20"
        >
          {/* HERO SECTION */}
          <section
            id="home"
            className="relative flex items-center min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)]"
          >
            <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24 grid gap-8">
              <motion.h1
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                className="test-lg uppercase tracking-widest text-slate-200"
              >
                Chloe Nibali — Full-Stack Software Developer
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight "
              >
                Building Software
                <br className="hidden sm:block" />
                <span className="sm:whitespace-nowrap">
                  <span className="bg-gradient-to-r from-rose-500 via-fuchsia-500 to-amber-500 bg-clip-text text-transparent">
                    from Hardware to Cloud
                  </span>
                </span>
              </motion.p>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                className="max-w-2xl text-lg"
              >
                <span className="font-bold text-xl text-rose-300">
                  I make complex systems work together.
                </span>
                <br />
                From device communication and telemetry to backend services and
                operator interfaces, I build software that connects the pieces.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                className="flex flex-wrap gap-3"
              >
                <a
                  href="#projects"
                  className="inline-flex items-center rounded-xl bg-slate-900 text-white px-5 py-3 font-medium shadow-sm 
              hover:opacity-60 border 
              focus:outline-none focus:ring-4 focus:ring-amber-400"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-xl border border-rose-400 px-5 py-3 font-medium 
              hover:bg-slate-700"
                >
                  Get in Touch
                </a>
              </motion.div>
            </div>
          </section>

          {/* About */}
          <AboutSection />

          {/* Projects Section */}
          <section id="projects" className="border-t border-slate-200">
            <div className="mx-auto max-w-6xl px-4 py-16 grid gap-10">
              <header className="flex items-end justify-between">
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Highlighted Projects
                </h2>
              </header>
              <ProjectsSection />
            </div>
          </section>

          {/* Skills */}
          <SkillsSection />

          {/* Contact */}
          <section id="contact" className="border-t border-slate-200">
            <div className="mx-auto max-w-6xl px-4 py-16 grid lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Let&apos;s talk
                </h2>
                <p className="mt-2">
                  For professional inquiries, collaboration, or questions about
                  my work, get in touch.
                </p>
                <ul className="mt-4 text-sm grid gap-1">
                  <li>
                    <a
                      className="underline underline-offset-4"
                      href="https://github.com/Chloe-SD"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub: Chloe-SD
                    </a>
                  </li>
                  <li>
                    <a
                      className="underline underline-offset-4"
                      href="https://www.linkedin.com/in/chloe-nibali/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn: Chloe Nibali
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
    </div>
  );
}
