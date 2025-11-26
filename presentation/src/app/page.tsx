"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Michroma, Space_Grotesk } from "next/font/google";
import {
  ArrowRight,
  Globe,
  Instagram,
  Linkedin,
  PlayCircle,
  Sparkles,
  Twitter,
} from "lucide-react";

const AuroraSpace = dynamic(() => import("@/components/AuroraSpace"), {
  ssr: false,
});

const displayFont = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

type SlideCard = {
  id: string;
  label: string;
  headline: string;
  tagline: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  cta?: string;
};

const slides: SlideCard[] = [
  {
    id: "pulse",
    label: "01 • Hyperdrive Vision",
    headline: "The Future Of Web Development Is Immersive",
    tagline: "From static pages to sonic experiences",
    description:
      "Web experiences can now feel like cinematic worlds. We combine responsive interfaces, motion design, and storytelling to architect sites that react, adapt, and resonate with every scroll.",
    highlights: [
      "Futuristic color systems anchored in neon gradients and holographic glass",
      "Cinematic motion language inspired by Luis Urrutia's visual tempo",
      "Layered depth using 3D canvases, particle systems, and zoom-text masks",
    ],
    metrics: [
      { label: "Key Pillars", value: "UI • UX • DX" },
      { label: "Latency Goal", value: "<200ms" },
      { label: "Immersion Index", value: "92%" },
    ],
    cta: "Launch the sonic experience",
  },
  {
    id: "stack",
    label: "02 • Tech Stack",
    headline: "Tech That Powers Cinematic Interfaces",
    tagline: "Next.js • React • Three.js • Tailwind • Framer Motion",
    description:
      "Modern web stacks empower us to compose futuristic design systems without sacrificing performance. Component-driven architectures keep the experience consistent across every device.",
    highlights: [
      "React Server Components with streaming transitions",
      "Framer Motion timelines for layered zooms & camera sweeps",
      "Three.js shaders for auroras, morphing geometry, and light scatter",
    ],
    metrics: [
      { label: "FPS Target", value: "60" },
      { label: "Bundle Size", value: "~145kb" },
      { label: "Reusable Modules", value: "52" },
    ],
    cta: "Decode the workflow",
  },
  {
    id: "music-player",
    label: "03 • Case Study",
    headline: "Showcasing The Music Player Universe",
    tagline: "Your flagship build — a reactive music interface",
    description:
      "The hero project blends an immersive audio visualizer with smart social integration. Users explore curated playlists while gradients sync with the currently playing track.",
    highlights: [
      "Live waveform reacting to audio amplitude in real-time",
      "Dynamic theme shifts that pulse with BPM & track mood",
      "Social deep links that transform listeners into community members",
    ],
    metrics: [
      { label: "Average Session", value: "7m 34s" },
      { label: "Click-Through", value: "+38%" },
      { label: "Social Upsell", value: "3 touchpoints" },
    ],
    cta: "Feel the interface",
  },
  {
    id: "social",
    label: "04 • Social Gravity",
    headline: "Linking Every Beat To Your Social Universe",
    tagline: "Cross-platform loyalty through seamless CTAs",
    description:
      "When the music intensifies, pulse-driven prompts light up the UI. Each call-to-action routes fans to your social hubs with consistent branding, micro-animations, and trust badges.",
    highlights: [
      "Presence-aware CTAs that scale with user engagement",
      "Verified handles & profile previews to build instant trust",
      "Share macros that auto-generate platform-ready snippets",
    ],
    metrics: [
      { label: "Conversion Lift", value: "+63%" },
      { label: "Platforms Synced", value: "IG • X • LinkedIn" },
      { label: "CTA Response", value: "1.5s average" },
    ],
    cta: "Amplify the signal",
  },
  {
    id: "impact",
    label: "05 • Launch Trajectory",
    headline: "Command The Stage During Your Presentation",
    tagline: "Immersive storytelling that keeps the crowd locked in",
    description:
      "Guide the audience through a narrative arc: the evolution of the web, the tools, the build, and the vision ahead. Each slide is timed with motion, zooms, and narrative cues.",
    highlights: [
      "Intro cinematic: sweeping zoom with techno vocal samples",
      "Middle act: live coding overlay & component architecture map",
      "Finale: 3D roadmap orbiting around your brand core",
    ],
    metrics: [
      { label: "Presentation Length", value: "14 min" },
      { label: "Engagement Beats", value: "5 segments" },
      { label: "Q&A Buffer", value: "3 min" },
    ],
    cta: "Own the spotlight",
  },
];

const socialLinks = [
  {
    label: "Website",
    value: "yourmusicplayer.site",
    icon: Globe,
    accent: "bg-cyan-400/70",
  },
  {
    label: "Instagram",
    value: "@yourhandle",
    icon: Instagram,
    accent: "bg-pink-500/70",
  },
  {
    label: "X (Twitter)",
    value: "@yourhandle",
    icon: Twitter,
    accent: "bg-sky-400/70",
  },
  {
    label: "LinkedIn",
    value: "in/yourprofile",
    icon: Linkedin,
    accent: "bg-blue-500/70",
  },
];

const timeline = [
  {
    label: "Phase 1",
    title: "Discovery & Sonic Moodboards",
    caption:
      "Benchmarking futuristic references, mapping user journeys, sourcing soundscapes, and locking your visual DNA.",
  },
  {
    label: "Phase 2",
    title: "Prototype & Interaction Layers",
    caption:
      "Rapid prototyping in React, designing hover states, scroll-driven zooms, and mask transitions for copy reveals.",
  },
  {
    label: "Phase 3",
    title: "Cinematic Polish & Social Sync",
    caption:
      "Fine-tuning color grading, easing curves, micro-animations, and embedding deep links to socials and playlists.",
  },
  {
    label: "Phase 4",
    title: "Showtime & Post-Launch Amplification",
    caption:
      "Deck rehearsals, stage pacing, custom looped backing audio, and publishing the experience to your community.",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(2);

  const gradientMotion = useMemo(
    () => ({
      animate: {
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      },
      transition: {
        duration: 16,
        repeat: Infinity,
        ease: "linear" as const,
      },
    }),
    [],
  );

  const active = slides[activeSlide];

  return (
    <div
      className={`relative min-h-screen overflow-hidden pb-32 ${displayFont.variable} ${bodyFont.variable}`}
    >
      <AuroraSpace />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(64,201,255,0.18),_transparent_60%)]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-6 pt-20 md:px-10 lg:px-12">
        <div className="glass-panel relative overflow-hidden">
          <motion.div
            {...gradientMotion}
            className="absolute inset-0 -z-10 opacity-60"
            style={{
              background:
                "linear-gradient(120deg, rgba(64,201,255,0.12), rgba(232,28,255,0.16), rgba(148,251,211,0.12))",
              backgroundSize: "180% 180%",
            }}
          />
          <div className="flex flex-col gap-8 px-8 py-10 md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-500/40 bg-slate-900/40 px-4 py-2 text-xs uppercase tracking-[0.4em] text-slate-300/90">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                Futuristic Web Development Narrative
              </span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="font-[var(--font-display)] text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
              >
                Command The Room With A{" "}
                <span className="techno-title inline-block">Techno-Cinematic Deck</span>
              </motion.h1>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-200/80 md:text-xl">
                Slide into your presentation with neon confidence. This deck fuses immersive
                storytelling, interactive tech breakdowns, and your music player showcase into a
                cinematic walkthrough built for maximum audience energy.
              </p>
            </div>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              href="#deck"
              className="holo-button pointer-events-auto self-start md:self-auto"
            >
              <span>
                <PlayCircle className="h-5 w-5 text-cyan-300" />
                Enter Presentation Mode
              </span>
            </motion.a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 md:px-10 lg:px-12">
        <section id="deck" className="grid gap-8 lg:grid-cols-[minmax(0,240px)_1fr] lg:items-start">
          <div className="glass-panel sticky top-8 hidden flex-col gap-3 p-6 lg:flex">
            <p className="font-[var(--font-display)] text-xs uppercase tracking-[0.45em] text-slate-300/80">
              Slide Selector
            </p>
            <div className="flex flex-col gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-600/30 bg-slate-950/30 px-4 py-4 text-left transition-all duration-300 ${
                    activeSlide === index
                      ? "border-cyan-400/60 shadow-[0_0_25px_rgba(64,201,255,0.25)]"
                      : "hover:border-cyan-300/25 hover:bg-slate-900/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                    <span>{slide.label}</span>
                    <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="mt-3 font-[var(--font-body)] text-sm text-slate-200">
                    {slide.headline}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div className="glass-panel flex gap-3 overflow-x-auto border border-slate-600/30 bg-slate-950/40 px-4 py-4 lg:hidden">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`flex min-w-[210px] flex-col gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeSlide === index
                      ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-100"
                      : "border-slate-600/30 bg-slate-900/40 text-slate-200"
                  }`}
                >
                  <span className="text-[0.6rem] uppercase tracking-[0.4em] text-slate-400">
                    {slide.label}
                  </span>
                  <span className="font-medium">{slide.headline}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -40, scale: 0.96 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="glass-panel relative overflow-hidden px-6 py-8 sm:px-10 sm:py-12"
              >
                <div className="slide-glow" aria-hidden />
                <div className="relative space-y-8">
                  <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.45em] text-cyan-100/90">
                      {active.label}
                    </div>
                    <h2
                      className="zoom-mask text-3xl font-[var(--font-display)] leading-tight text-white sm:text-4xl lg:text-5xl"
                      data-text={active.headline}
                    >
                      <span className="sr-only">{active.headline}</span>
                    </h2>
                    <p className="text-sm uppercase tracking-[0.45em] text-slate-400">
                      {active.tagline}
                    </p>
                    <p className="max-w-2xl text-base leading-relaxed text-slate-200/85 sm:text-lg">
                      {active.description}
                    </p>
                  </div>

                  <div className="grid gap-6 rounded-3xl border border-slate-600/30 bg-slate-950/40 p-6 sm:grid-cols-2">
                    <div className="space-y-4">
                      <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                        Immersion Highlights
                      </p>
                      <ul className="space-y-3 text-sm text-slate-200/90">
                        {active.highlights.map((item) => (
                          <li key={item} className="relative pl-6">
                            <span className="absolute left-1 top-2 h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_12px_rgba(64,201,255,0.7)]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid gap-4 rounded-2xl border border-slate-600/30 bg-slate-900/40 p-6">
                      <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                        Key Metrics
                      </p>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {active.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-slate-600/20 bg-slate-950/40 p-3 text-center"
                          >
                            <p className="text-[0.65rem] uppercase tracking-[0.35em] text-slate-400">
                              {metric.label}
                            </p>
                            <p className="mt-2 font-[var(--font-display)] text-lg text-slate-100">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {active.id === "music-player" && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                      className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-slate-900/50"
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(232,28,255,0.3),_transparent_65%)] opacity-70" />
                      <div className="relative grid gap-8 p-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:p-10">
                        <div className="space-y-4">
                          <p className="text-xs uppercase tracking-[0.45em] text-slate-300/80">
                            Spotlight: Music Player Build
                          </p>
                          <h3 className="text-2xl font-[var(--font-display)] text-white">
                            Inject your real screenshot into{" "}
                            <code className="rounded bg-slate-950/60 px-2 py-1 text-sm text-cyan-200">
                              /public/music-player-showcase.svg
                            </code>
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-200/85">
                            Use this frame during the presentation to walk through feature callouts:
                            adaptive gradients, audio-reactive animations, and the handoff to social
                            profiles. Swap the placeholder with your final UI capture to make it
                            personal.
                          </p>
                          <div className="flex flex-wrap gap-3 pt-2">
                            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-cyan-100/90">
                              Playlist Sync
                            </span>
                            <span className="rounded-full border border-pink-400/20 bg-pink-400/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-pink-100/90">
                              Visualizer
                            </span>
                            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-emerald-100/90">
                              Social Gateway
                            </span>
                          </div>
                        </div>
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-600/30 bg-slate-950">
                          <Image
                            src="/music-player-showcase.svg"
                            alt="Music player presentation frame"
                            fill
                            className="object-cover object-center"
                            priority
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
                    className="flex flex-wrap items-center gap-4"
                  >
                    <div className="holo-button pointer-events-auto">
                      <span>
                        {active.cta ?? "Experience the slide"}
                        <ArrowRight className="h-4 w-4 text-cyan-300" />
                      </span>
                    </div>
                    <p className="text-sm text-slate-300/80">
                      Deliver this segment with cinematic pacing and ambient synth underscoring.
                    </p>
                  </motion.div>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="glass-panel overflow-hidden px-6 py-8 sm:px-10 sm:py-10"
              >
                <p className="text-xs uppercase tracking-[0.45em] text-slate-300/70">
                  Presentation Timeline
                </p>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl text-white">
                  Pace the story in four cinematic chapters
                </h3>
                <div className="mt-6 space-y-6">
                  {timeline.map((item, index) => (
                    <div key={item.label} className="relative pl-6">
                      <span className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center">
                        <span className="h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_12px_rgba(64,201,255,0.7)]" />
                      </span>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                          {item.label}
                        </p>
                        <p className="text-xs text-slate-200/70">{index * 3 + 1} -{" "}
                          {(index + 1) * 3 + 1} min
                        </p>
                      </div>
                      <p className="mt-2 font-[var(--font-display)] text-lg text-slate-100">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-300/80">{item.caption}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="glass-panel flex flex-col gap-6 overflow-hidden px-6 py-8 sm:px-10 sm:py-10"
              >
                <p className="text-xs uppercase tracking-[0.45em] text-slate-300/70">
                  Social Signal Boost
                </p>
                <h3 className="font-[var(--font-display)] text-2xl text-white">
                  Spotlight your handles while the hype is hottest
                </h3>
                <p className="text-sm text-slate-300/80">
                  Use this panel to drop your live links mid-presentation. Animated callouts pulse
                  in sync with the beat, nudging your audience to follow, stream, and share.
                </p>
                <div className="grid gap-3">
                  {socialLinks.map((link) => (
                    <div
                      key={link.label}
                      className="relative flex items-center justify-between rounded-2xl border border-slate-600/30 bg-slate-950/40 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${link.accent}`}>
                          <link.icon className="h-5 w-5 text-white" />
                        </span>
                        <div>
                          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                            {link.label}
                          </p>
                          <p className="text-sm font-medium text-slate-100">{link.value}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-cyan-400/30 bg-slate-900/40 p-4 text-xs text-slate-300/80">
                  Tip: prep QR codes that launch each profile. Trigger the animation when the music
                  hits a drop, creating a memorable participation moment.
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="glass-panel relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.45em] text-slate-300/70">
                Rehearsal Checklist
              </p>
              <h3 className="font-[var(--font-display)] text-2xl text-white md:text-3xl">
                Deliver your talk like a launch trailer
              </h3>
              <ul className="space-y-3 text-sm text-slate-300/80">
                <li>• Sync the slide transitions with your soundtrack for dramatic beats.</li>
                <li>• Practice zoomed text reveals so narration lands as the mask opens.</li>
                <li>• Prepare a live demo switch to your hosted site for wow-factor.</li>
                <li>• Close with the roadmap orbit and invite the audience to connect.</li>
              </ul>
            </div>
            <div className="glass-panel flex max-w-md flex-col gap-4 border border-cyan-400/30 bg-slate-950/60 px-6 py-6">
              <p className="text-xs uppercase tracking-[0.4em] text-cyan-200/90">
                Execution Matrix
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                    Soundtrack
                  </p>
                  <p className="font-[var(--font-display)] text-lg text-white">Cyberwave Mix</p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                    Stage Lighting
                  </p>
                  <p className="font-[var(--font-display)] text-lg text-white">Cool Neon Wash</p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                    Slides Runtime
                  </p>
                  <p className="font-[var(--font-display)] text-lg text-white">14:00</p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-400">
                    Bonus Assets
                  </p>
                  <p className="font-[var(--font-display)] text-lg text-white">QR Cards + Poster</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto mt-24 max-w-6xl px-6 text-center text-xs uppercase tracking-[0.45em] text-slate-500 md:px-10 lg:px-12">
        Ready to deploy? Swap the placeholder assets, rehearse with the soundtrack, and unleash this
        deck to your campus audience.
      </footer>
    </div>
  );
}
