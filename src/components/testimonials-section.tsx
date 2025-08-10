"use client"

import Reveal from "@/components/reveal"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const testimonials = [
  {
    name: "Alex R.",
    role: "Product Lead",
    quote: "Delivered fast with excellent communication. The code quality and attention to UX details were top-tier.",
  },
  {
    name: "Sofia M.",
    role: "Startup Founder",
    quote: "Turned a rough concept into a polished app ahead of schedule. Reliable, proactive, and highly skilled.",
  },
  {
    name: "Daniel K.",
    role: "Engineering Manager",
    quote: "Seamless collaboration across web and mobile. Scalable architecture and clean, maintainable code.",
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-28 py-24">
      <Reveal>
        <h2 className="mb-2 text-center text-3xl font-bold sm:text-4xl">
          <span className="bg-gradient-to-r from-[#8353E2] to-[#276100ce] bg-clip-text text-transparent">
            Testimonials
          </span>
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-zinc-300">What clients say about working together.</p>
      </Reveal>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.05}>
            <Card className="border-white/10 bg-black/40 p-5 backdrop-blur-xl">
              <CardHeader className="p-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8353E2] to-[#276100ce] text-[13px] font-bold text-black">
                    {t.name
                      .split(" ")
                      .map((s) => s[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-medium text-zinc-100">{t.name}</div>
                    <div className="text-xs text-zinc-400">{t.role}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="mt-4 p-0">
                <blockquote className="text-zinc-200">{'"' + t.quote + '"'}</blockquote>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
