"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import GradientWaves from "@/components/gradient-waves"

export default function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, -60])
  const y2 = useTransform(scrollY, [0, 600], [0, 40])

  const smoothTo = (id: string) => {
    const el = document.querySelector(id)
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="top" className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
      {/* Background animation */}
      <GradientWaves />

      {/* Parallax glow layers */}
      <motion.div
        style={{ y: y1 }}
        aria-hidden
        className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#8353E2]/40 blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#276100ce]/40 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="bg-gradient-to-r from-white via-white to-zinc-300 bg-clip-text text-transparent">
            {"<EDOHWAREZ/>"}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
          className="mx-auto mt-4 max-w-2xl text-balance text-lg text-zinc-300 sm:text-xl"
        >
          {"Full-Stack & Mobile Developer | Turning Ideas into Functional, Modern Experiences"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            className="h-12 rounded-xl bg-gradient-to-r from-[#8353E2] to-[#276100ce] px-6 text-black shadow-[0_8px_40px_-12px_rgba(131,83,226,0.6)] transition hover:opacity-90"
            onClick={() => smoothTo("#projects")}
          >
            <Play className="mr-2 h-5 w-5" />
            View Portfolio
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-xl border-white/20 bg-white/5 px-6 text-white backdrop-blur-md transition hover:bg-white/10"
            onClick={() => smoothTo("#contact")}
          >
            Hire Me
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
