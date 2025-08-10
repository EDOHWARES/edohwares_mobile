"use client"

import { useState } from "react"
import Reveal from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { sendMessage } from "@/app/contact-actions"
import { SiWhatsapp } from "react-icons/si"

export default function ContactSection() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  async function action(formData: FormData) {
    setLoading(true)
    try {
      await sendMessage(formData)
      toast({
        title: "Message sent",
        description: "Thanks! I’ll get back to you shortly.",
      })
    } catch (e) {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact me directly.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
      ;(document.getElementById("contact-form") as HTMLFormElement | null)?.reset()
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 py-24">
      <Reveal>
        <h2 className="mb-2 text-center text-3xl font-bold sm:text-4xl">
          <span className="bg-gradient-to-r from-[#8353E2] to-[#276100ce] bg-clip-text text-transparent">Contact</span>
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-zinc-300">
          Ready to build? Send a message or reach me directly.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal>
          <Card className="border-white/10 bg-black/40 backdrop-blur-xl">
            <CardContent className="p-6">
              <form id="contact-form" action={action} className="space-y-4">
                <Input
                  name="name"
                  placeholder="Your name"
                  required
                  className="border-white/20 bg-white/5 text-white placeholder:text-zinc-400"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                  className="border-white/20 bg-white/5 text-white placeholder:text-zinc-400"
                />
                <Textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="border-white/20 bg-white/5 text-white placeholder:text-zinc-400"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#8353E2] to-[#276100ce] text-black hover:opacity-90"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="border-white/10 bg-black/40 backdrop-blur-xl">
            <CardContent className="flex h-full flex-col justify-center gap-4 p-6">
              <a
                href="mailto:edohemmanuel4real@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 text-white transition hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8353E2] to-[#276100ce] text-black">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-zinc-400">edohemmanuel4real@gmail.com</div>
                  </div>
                </div>
                <span className="text-sm text-zinc-400 group-hover:text-white">Open</span>
              </a>

              <a
                href="https://wa.me/2347048126687"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 text-white transition hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-black">
                    <SiWhatsapp className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-sm text-zinc-400">+234 7048 126 687</div>
                  </div>
                </div>
                <span className="text-sm text-zinc-400 group-hover:text-white">Message</span>
              </a>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
