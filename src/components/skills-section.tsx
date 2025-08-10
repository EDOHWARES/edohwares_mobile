"use client"

import type React from "react"

import Reveal from "@/components/reveal"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiFlutter,
  SiExpo,
  SiNextdotjs,
  SiGit,
  SiDocker,
  SiTailwindcss,
  SiTypescript,
  SiReactquery,
} from "react-icons/si"

type Skill = { name: string; level: number; icon: React.ReactNode }

const web: Skill[] = [
  { name: "React / Next.js", level: 92, icon: <SiNextdotjs className="h-5 w-5" /> },
  { name: "TypeScript", level: 90, icon: <SiTypescript className="h-5 w-5" /> },
  { name: "Node.js", level: 88, icon: <SiNodedotjs className="h-5 w-5" /> },
  { name: "MongoDB", level: 82, icon: <SiMongodb className="h-5 w-5" /> },
  { name: "Tailwind CSS", level: 92, icon: <SiTailwindcss className="h-5 w-5" /> },
  { name: "TanStack Query", level: 84, icon: <SiReactquery className="h-5 w-5" /> },
]

const mobile: Skill[] = [
  { name: "React Native", level: 88, icon: <SiReact className="h-5 w-5" /> },
  { name: "Expo", level: 86, icon: <SiExpo className="h-5 w-5" /> },
  { name: "Flutter", level: 78, icon: <SiFlutter className="h-5 w-5" /> },
]

const tools: Skill[] = [
  { name: "Git", level: 92, icon: <SiGit className="h-5 w-5" /> },
  { name: "Docker", level: 70, icon: <SiDocker className="h-5 w-5" /> },
  { name: "React", level: 90, icon: <SiReact className="h-5 w-5" /> },
]

function SkillItem({ s }: { s: Skill }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="text-[#8353E2]">{s.icon}</span>
          <span>{s.name}</span>
        </div>
        <span className="text-xs text-zinc-400">{s.level}%</span>
      </div>
      <Progress
        value={s.level}
        className="h-2 bg-white/10"
      />
    </div>
  )
}

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-28 py-24">
      <Reveal>
        <h2 className="mb-8 text-center text-3xl font-bold sm:text-4xl">
          <span className="bg-gradient-to-r from-[#8353E2] to-[#276100ce] bg-clip-text text-transparent">
            Skills & Tech Stack
          </span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Reveal>
          <Card className="border-white/10 bg-black/40 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-zinc-100">Web</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {web.map((s) => (
                <SkillItem key={s.name} s={s} />
              ))}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="border-white/10 bg-black/40 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-zinc-100">Mobile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mobile.map((s) => (
                <SkillItem key={s.name} s={s} />
              ))}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.2}>
          <Card className="border-white/10 bg-black/40 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-zinc-100">Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tools.map((s) => (
                <SkillItem key={s.name} s={s} />
              ))}
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
