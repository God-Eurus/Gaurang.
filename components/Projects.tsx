'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { Reveal } from '@/components/ui/reveal'
import { projects } from '@/lib/projects'
import { cn } from '@/lib/utils'

const STARLIGHT = "230,240,255"

// deep space: nebula haze and a distant sun (stars come from the page-wide field)
function SpaceBackdrop() {
    return (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),rgba(230,240,255,0.05)_35%,transparent_70%)]" />
            {[
                { left: "-15%", top: "10%", size: 800, dur: 50 },
                { left: "50%", top: "45%", size: 900, dur: 60 },
            ].map((b, i) => (
                // skipped on phones, where big blurred layers are costly
                <div
                    key={i}
                    className="hidden md:block absolute rounded-full blur-3xl will-change-transform animate-[haze_var(--d)_ease-in-out_infinite] motion-reduce:animate-none"
                    style={{ "--d": `${b.dur}s`, left: b.left, top: b.top, width: b.size, height: b.size * 0.55, background: `radial-gradient(ellipse at center, rgba(${STARLIGHT},0.07), rgba(161,161,170,0.03) 45%, transparent 70%)` } as React.CSSProperties}
                />
            ))}
        </div>
    )
}

// One full-width slide per project in a native scroll-snap strip (swipe, trackpad and
// arrow keys all work without JS); the planets below pick a slide and track the scroll.
export function Projects() {
    const stripRef = useRef<HTMLUListElement>(null)
    const [active, setActive] = useState(0)

    const go = (i: number) => {
        const strip = stripRef.current!
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        strip.scrollTo({ left: i * strip.clientWidth, behavior: reduce ? "auto" : "smooth" })
    }

    const arrow = "grid place-items-center shrink-0 w-11 h-11 rounded-full border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white disabled:opacity-30 disabled:pointer-events-none"

    return (
        <section className="relative w-full overflow-hidden selection:bg-zinc-800 selection:text-white">
            <SpaceBackdrop />

            <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-16 md:pt-24 md:pb-28">
                <div className="mb-8 md:mb-14 text-center">
                    <p className="mb-4 text-[10px] uppercase tracking-[0.35em] font-mono text-zinc-500">Chapter 04 · Orbit</p>
                    <Reveal>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-b from-white to-white/40 tracking-tighter uppercase">
                            Selected Works
                        </h2>
                    </Reveal>
                    <p className="mt-4 text-sm md:text-base text-zinc-400">Nine worlds I&apos;ve launched. Swipe, or pick a planet.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <ul
                        ref={stripRef}
                        tabIndex={0}
                        aria-label="Projects"
                        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
                        className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {projects.map((p, i) => (
                            <li
                                key={p.title}
                                className={cn(
                                    "w-full shrink-0 snap-center snap-always grid content-start lg:content-center lg:grid-cols-[1.75fr_1fr] gap-6 lg:gap-12 transition-[opacity,scale] duration-500 motion-reduce:transition-none",
                                    active === i ? "opacity-100" : "opacity-30 scale-95",
                                )}
                            >
                                {/* the site itself, uncropped and in colour, inside a browser frame */}
                                <a
                                    href={p.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ${p.title}`}
                                    className="group block overflow-hidden rounded-xl md:rounded-2xl border border-zinc-800 bg-zinc-900 transition-colors hover:border-zinc-600"
                                >
                                    <span className="flex items-center gap-1.5 px-3 md:px-4 h-8 md:h-10 border-b border-zinc-800">
                                        {[0, 1, 2].map((d) => <span key={d} className="w-2 h-2 rounded-full bg-zinc-700" />)}
                                        <span className="mx-auto pr-9 font-mono text-[10px] md:text-xs text-zinc-400">{new URL(p.link).hostname.replace("www.", "")}</span>
                                    </span>
                                    <span className="relative block aspect-[1470/835] overflow-hidden">
                                        <Image
                                            src={p.image}
                                            alt={`${p.title} homepage`}
                                            fill
                                            placeholder="blur"
                                            // have the neighbours ready before they are swiped in
                                            loading={Math.abs(active - i) <= 1 ? "eager" : "lazy"}
                                            sizes="(min-width: 1280px) 750px, (min-width: 1024px) 60vw, 100vw"
                                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                        />
                                    </span>
                                </a>

                                <div className="px-1 lg:self-center">
                                    <p className="font-mono text-xs text-zinc-500">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
                                    <h3 className="mt-2 text-2xl md:text-4xl font-bold tracking-tight text-white">{p.title}</h3>
                                    <p className="mt-3 max-w-prose text-sm md:text-base leading-relaxed text-zinc-400">{p.description}</p>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {p.tags.map((t) => (
                                            <li key={t} className="rounded-full border border-zinc-800 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">{t}</li>
                                        ))}
                                    </ul>
                                    <a
                                        href={p.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 h-11 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
                                    >
                                        Visit site
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>

                    {/* planets on one orbit line: the project picker */}
                    <div className="mt-8 md:mt-14 flex items-start gap-4">
                        <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous project" className={cn(arrow, "hidden sm:grid md:mt-2.5")}>
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="relative flex-1 flex justify-between">
                            <div aria-hidden className="absolute inset-x-0 top-5 sm:top-[22px] md:top-8 h-px bg-zinc-800" />
                            {projects.map((p, i) => (
                                <button
                                    key={p.title}
                                    type="button"
                                    onClick={() => go(i)}
                                    aria-label={`Show ${p.title}`}
                                    aria-current={active === i}
                                    className="group relative flex-1 min-w-0 flex flex-col items-center"
                                >
                                    <span className="block w-full max-w-11 md:max-w-16 aspect-square">
                                        <span className={cn(
                                            "relative block w-full h-full overflow-hidden rounded-full transition-[scale,box-shadow] duration-500",
                                            active === i ? "scale-100 shadow-[0_0_0_2px_#000,0_0_0_3px_#fff,0_0_28px_rgba(230,240,255,0.45)]" : "scale-[0.62] group-hover:scale-75",
                                        )}>
                                            <Image src={p.image} alt="" fill sizes="128px" className="object-cover" />
                                            {/* sphere shading, lit from the sun at top right */}
                                            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_68%_28%,rgba(255,255,255,0.35),transparent_35%,rgba(0,0,0,0.45)_65%,rgba(0,0,0,0.85))]" />
                                        </span>
                                    </span>
                                    <span className={cn("hidden lg:block mt-3 text-xs transition-colors", active === i ? "text-white" : "text-zinc-500 group-hover:text-zinc-300")}>{p.title}</span>
                                </button>
                            ))}
                        </div>
                        <button type="button" onClick={() => go(active + 1)} disabled={active === projects.length - 1} aria-label="Next project" className={cn(arrow, "hidden sm:grid md:mt-2.5")}>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
