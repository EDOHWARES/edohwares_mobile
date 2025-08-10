"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import Reveal from "@/components/reveal"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

import stylish_img from "@/assets/stylish.png";

import type { StaticImageData } from "next/image"

type Project = {
  title: string
  desc: string
  tags: string[]
  img: string | StaticImageData
  live?: string
  code?: string
}

const projects: Project[] = [
  {
    title: "Stylish Ecommerce React Native App",
    desc: "Mobile CRUD app with authentication and public API integration.",
    tags: ["React Native", "React Native Reanimated", "Tailwind CSS", "Node.js", "Expo"],
    img: stylish_img,
    live: "https://github.com/EDOHWARES/stylish",
    code: "https://github.com/EDOHWARES/stylish",
  },
  {
    title: "Meteor Chat App",
    desc: "Real-time messaging client with modern, responsive UI.",
    tags: ["WebSocket", "React", "Node.js", "Tailwind"],
    img: "/placeholder.svg?height=640&width=1024",
    live: "#",
    code: "#",
  },
  {
    title: "Flutter RealWorld App",
    desc: "Cross-platform mobile CRUD app with beautiful UI and fast performance.",
    tags: ["Flutter", "Dart", "Provider"],
    img: "/placeholder.svg?height=640&width=1024",
    live: "#",
    code: "#",
  },
  {
    title: "MERN Projects Collection",
    desc: "A selection of production-ready MERN stack web projects.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    img: "/placeholder.svg?height=640&width=1024",
    live: "#",
    code: "#",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-28 py-24">
      <Reveal>
        <h2 className="mb-2 text-center text-3xl font-bold sm:text-4xl">
          <span className="bg-gradient-to-r from-[#8353E2] to-[#276100ce] bg-clip-text text-transparent">Projects</span>
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-center text-zinc-300">
          Selected work across web and mobile. Each project focuses on clean UX, solid architecture, and performance.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
          >
            <Card className="group overflow-hidden border-white/10 bg-black/40 backdrop-blur-xl">
              <CardHeader className="space-y-2">
                <CardTitle className="flex items-center justify-between">
                  <span>{p.title}</span>
                </CardTitle>
                <CardDescription className="text-zinc-300">{p.desc}</CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                  <Image
                    alt={p.title}
                    src={p.img || "/placeholder.svg"}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="border-white/10 bg-white/10 text-zinc-100">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    asChild
                    size="sm"
                    className="bg-gradient-to-r from-[#8353E2] to-[#276100ce] text-black hover:opacity-90"
                  >
                    <a href={p.live} target="_blank" rel="noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                  >
                    <a href={p.code} target="_blank" rel="noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </a>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
