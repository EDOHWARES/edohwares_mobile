"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { motion, useScroll } from "framer-motion"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
]

export default function Header() {
  const { scrollYProgress } = useScroll()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleSmoothScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="origin-left h-1 bg-gradient-to-r from-[#8353E2] via-[#8353E2] to-[#276100ce]"
      />
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 py-3 transition-all",
          "rounded-b-2xl border-b border-white/10",
          "bg-black/30 backdrop-blur-xl",
          scrolled ? "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]" : "",
        )}
      >
        <Link
          href="#top"
          onClick={(e) => handleSmoothScroll(e, "#top")}
          className="relative text-lg font-semibold tracking-wide text-zinc-200"
        >
          <span className="text-zinc-400">{"<EDOHWAREZ/>"}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleSmoothScroll(e, l.href)}
              className="rounded-md px-3 py-2 text-sm text-zinc-300 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <Button asChild className="ml-2 bg-gradient-to-r from-[#8353E2] to-[#276100ce] text-black hover:opacity-90">
            <a href="#contact" onClick={(e) => handleSmoothScroll(e, "#contact")}>
              Hire Me
            </a>
          </Button>
        </nav>

        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-zinc-300 hover:text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-black/50 p-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleSmoothScroll(e, l.href)}
                className="rounded-md px-3 py-2 text-base text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <Button asChild className="mt-2 bg-gradient-to-r from-[#8353E2] to-[#276100ce] text-black hover:opacity-90">
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, "#contact")}>
                Hire Me
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
