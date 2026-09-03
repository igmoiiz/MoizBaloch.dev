"use client"

import { useRef, useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

const RESUMES = [
  { file: "/Resume_Master.pdf", label: "Master Resume", role: "General" },
  { file: "/Resume_AI_ML_Engineer.pdf", label: "AI/ML Engineer", role: "AI/ML Engineer" },
  { file: "/Resume_Data_Scientist.pdf", label: "Data Scientist", role: "Data Scientist" },
] as const

interface ResumeDownloadProps {
  variant?: "hero" | "nav"
}

export default function ResumeDownload({ variant = "nav" }: ResumeDownloadProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [open])

  const download = (file: string, label: string) => {
    const link = document.createElement("a")
    link.href = file
    link.download = `Abdul_Moaiz_${label.replace(/\s+/g, "_")}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setOpen(false)
  }

  if (variant === "hero") {
    return (
      <div ref={ref} className="relative inline-block">
        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-2 rounded-md bg-champagne px-4 py-2.5 font-mono text-sm text-black transition-colors hover:bg-champagne-bright"
        >
          <FileText className="h-4 w-4" /> Download Resume
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
        </button>
        <Dropdown open={open} onSelect={download} />
      </div>
    )
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="hidden items-center gap-1.5 border border-champagne/40 bg-transparent px-4 py-1.5 font-mono text-[13px] text-champagne transition-colors hover:bg-champagne hover:text-black md:inline-flex"
      >
        Resume
        <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} />
      </button>
      <Dropdown open={open} onSelect={download} />
    </div>
  )
}

function Dropdown({
  open,
  onSelect,
}: {
  open: boolean
  onSelect: (file: string, label: string) => void
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -4, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.97 }}
          transition={{ duration: 0.15 }}
          className="absolute left-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-lg border border-white/[0.08] bg-[#0d0d0d] shadow-lg"
        >
          {RESUMES.map((r) => (
            <button
              key={r.file}
              onClick={() => onSelect(r.file, r.label)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left font-mono text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-champagne"
            >
              <FileText className="h-3.5 w-3.5 shrink-0 text-champagne/60" />
              <span className="flex flex-col">
                <span className="text-foreground">{r.label}</span>
                <span className="text-[11px] text-muted-foreground/60">{r.role}</span>
              </span>
            </button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
