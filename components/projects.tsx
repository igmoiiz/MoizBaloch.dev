"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Box, Github, Globe, Lock } from "lucide-react"
import Reveal from "@/components/reveal"
import SectionHeading from "@/components/section-heading"
import ProjectVideo from "@/components/project-video"
import { CATEGORIES, FEATURED, PROJECTS, type ProjectCategory, type ProjectLink } from "@/lib/projects"

type Filter = "All" | ProjectCategory

function CodeLink({ project, title }: { project: ProjectLink; title: string }) {
  if (project.repo) {
    return (
      <a
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-champagne"
        aria-label={`View the ${title} code on GitHub`}
        data-cursor
      >
        <Github className="h-3.5 w-3.5" />
        <span>code</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-champagne transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
      </a>
    )
  }
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-white/35">
      <Lock className="h-3.5 w-3.5" />
      {project.visibility ?? "Private repo"}
    </span>
  )
}

function Featured() {
  return (
    <div className="space-y-24 md:space-y-32">
      {FEATURED.map((p, i) => {
        const flip = i % 2 === 1
        return (
          <article
            key={p.slug}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            aria-labelledby={`featured-${p.slug}`}
          >
            <Reveal
              className={`lg:col-span-7 ${flip ? "lg:order-2" : ""} ${p.aspect === "1/1" ? "mx-auto w-full max-w-[560px]" : ""}`}
            >
              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0d0d] shadow-[0_40px_120px_-40px_rgba(214,201,168,0.18)]">
                <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
                  <span className="terminal-dot bg-white/10" />
                  <span className="terminal-dot bg-white/10" />
                  <span className="terminal-dot bg-white/10" />
                  <span className="ml-3 truncate font-mono text-[11px] tracking-wider text-muted-foreground">
                    ~/featured/<span className="text-champagne">{p.slug}</span>
                  </span>
                </div>
                <ProjectVideo title={p.title} src={p.video} poster={p.poster} aspect={p.aspect} />
              </div>
            </Reveal>

            <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
              <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
                <span className="text-champagne">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-champagne/40" />
                <span className="uppercase tracking-[0.25em]">{p.kicker}</span>
              </div>

              <h3
                id={`featured-${p.slug}`}
                className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl"
              >
                {p.title}
              </h3>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{p.summary}</p>

              <ul className="mt-6 space-y-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/[0.08] px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.06] pt-5">
                <span className="font-mono text-xs text-white/30">{p.year}</span>
                {p.credit ? <span className="font-mono text-xs text-white/40">{p.credit}</span> : null}
                <span className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                  {p.demo ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs text-champagne transition-colors hover:text-champagne-bright"
                      aria-label={`Open the ${p.title} live demo`}
                      data-cursor
                    >
                      <Globe className="h-3.5 w-3.5" /> live demo
                    </a>
                  ) : null}
                  {p.model ? (
                    <a
                      href={p.model}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-champagne"
                      aria-label={`View the ${p.title} model on Hugging Face`}
                      data-cursor
                    >
                      <Box className="h-3.5 w-3.5" /> model
                    </a>
                  ) : null}
                  <CodeLink project={p} title={p.title} />
                </span>
              </div>
            </Reveal>
          </article>
        )
      })}
    </div>
  )
}

function Index() {
  const [filter, setFilter] = useState<Filter>("All")

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: PROJECTS.length }
    for (const p of PROJECTS) c[p.category] = (c[p.category] ?? 0) + 1
    return c
  }, [])

  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  const filters: Filter[] = ["All", ...CATEGORIES]

  return (
    <div>
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground">The index</div>
            <h3 className="mt-3 font-serif text-3xl tracking-tight md:text-4xl">
              Everything else, <span className="italic text-champagne">by discipline.</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
            {filters.map((f) => {
              const active = f === filter
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border-champagne bg-champagne text-[#060606]"
                      : "border-white/15 text-muted-foreground hover:border-champagne/50 hover:text-champagne"
                  }`}
                  data-cursor
                >
                  {f}
                  <span className={`ml-1.5 ${active ? "text-[#060606]/60" : "text-white/30"}`}>{counts[f] ?? 0}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <ul className="mt-10 border-t border-white/[0.08]" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.025 }}
              className="group relative border-b border-white/[0.08]"
            >
              <div className="absolute inset-0 origin-left scale-x-0 bg-white/[0.025] transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden />
              <div className="relative grid gap-3 py-6 md:grid-cols-[3rem_minmax(0,1.1fr)_minmax(0,1fr)_9rem] md:gap-6 md:py-7">
                <span className="hidden pt-1 font-mono text-xs text-white/25 md:block">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-champagne-bright">
                      {p.title}
                    </h4>
                    {p.status === "In Progress" ? (
                      <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                        In progress
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                </div>

                <div className="flex flex-wrap content-start gap-2 md:pt-1.5">
                  <span className="rounded-md border border-champagne/25 px-2 py-0.5 font-mono text-[11px] text-champagne/90">
                    {p.category}
                  </span>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/[0.08] px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 md:flex-col md:items-end md:justify-start md:pt-1.5">
                  <span className="font-mono text-xs text-white/30">{p.year}</span>
                  <CodeLink project={p} title={p.title} />
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

export default function Projects() {
  const total = FEATURED.length + PROJECTS.length
  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:px-10 md:py-32 lg:px-16">
      <SectionHeading
        index="04"
        eyebrow="Selected Work"
        title={
          <>
            Projects I&apos;ve{" "}
            <span className="font-serif italic text-champagne">built & shipped.</span>
          </>
        }
        description={`${total} projects across healthcare AI, enterprise software, language models and computer vision. Nine of them come with a demo you can watch, and the rest are indexed below.`}
      />

      <Featured />

      <div className="mt-28 md:mt-36">
        <Index />
      </div>

      <Reveal delay={0.1} className="mt-12 text-center">
        <a
          href="https://github.com/igmoiiz?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-champagne/50 hover:text-champagne"
          data-cursor
        >
          <Github className="h-4 w-4" /> browse all 70+ public repositories
        </a>
      </Reveal>
    </section>
  )
}
