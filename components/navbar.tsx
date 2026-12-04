"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import ResumeDownload from "@/components/resume-download"
import { smoothScrollTo } from "@/lib/smooth-scroll"

const NAV_ITEMS = [
  { name: "About", id: "about" },
  { name: "Mobile", id: "mobile-era" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Roadmap", id: "roadmap" },
  { name: "Experience", id: "experience" },
  { name: "Publications", id: "publications" },
  { name: "Contact", id: "contact" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const go = (id: string) => {
    smoothScrollTo(id)
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "border-b border-white/[0.06] bg-[#060606]/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10 lg:px-16">
        <button
          onClick={() => go("hero")}
          className="group flex items-center gap-2"
          aria-label="Abdul Moaiz, back to top"
          data-cursor
        >
          <span className="font-serif text-xl tracking-tight">
            Moaiz<span className="text-champagne">.</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              aria-current={active === item.id ? "true" : undefined}
              className={`relative rounded-md px-3 py-1.5 font-mono text-[13px] transition-colors hover:bg-white/[0.04] hover:text-champagne ${
                active === item.id ? "text-champagne" : "text-muted-foreground"
              }`}
              data-cursor
            >
              {item.name}
              {active === item.id ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-champagne"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ResumeDownload variant="nav" />

          <button
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.1] text-muted-foreground transition-colors hover:text-champagne lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden border-b border-white/[0.06] bg-[#060606]/95 backdrop-blur-md lg:hidden"
        >
          <div className="space-y-1 px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="block w-full rounded-md px-3 py-2.5 text-left font-mono text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-champagne"
              >
                {item.name}
              </button>
            ))}
            <ResumeDownload variant="nav" />
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
