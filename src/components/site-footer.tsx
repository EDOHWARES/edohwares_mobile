"use client"

import { Github, Linkedin, Twitter, ArrowUpToLine } from "lucide-react"

export default function SiteFooter() {
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="mt-24 bg-black/30 py-10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-sm text-zinc-400 md:flex-row">
        <div>{"© " + new Date().getFullYear() + " EDOHWAREZ. All rights reserved."}</div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/EDOHWARES/" className="rounded-md p-2 text-zinc-400 transition hover:text-white" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://linkedin/in/0xedohwarez" className="rounded-md p-2 text-zinc-400 transition hover:text-white" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="https://x.com/0xedohwarez" className="rounded-md p-2 text-zinc-400 transition hover:text-white" aria-label="X/Twitter">
            <Twitter className="h-5 w-5" />
          </a>
          <button
            onClick={toTop}
            className="ml-2 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white transition hover:bg-white/10"
            aria-label="Back to Top"
          >
            <ArrowUpToLine className="h-4 w-4" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  )
}
