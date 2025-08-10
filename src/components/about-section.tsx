"use client"

import { motion } from "framer-motion"
import Reveal from "@/components/reveal"

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 py-24">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold sm:text-4xl"
          >
            <span className="bg-gradient-to-r from-[#8353E2] to-[#276100ce] bg-clip-text text-transparent">
              About Me
            </span>
          </motion.h2>
          <p className="mx-auto mt-4 text-pretty text-zinc-300">
            I&apos;m a MERN stack developer building modern, performant web apps and crafting polished mobile
            experiences with React Native and Flutter. I adapt quickly, communicate clearly, and love transforming ideas
            into scalable, reliable products.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
