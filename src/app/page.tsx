import Header from "@/components/header"
import Hero from "@/components/hero"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import SiteFooter from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-zinc-100 antialiased">
      {/* Subtle grid/texture background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(131,83,226,0.15),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(39,97,0,0.25),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(131,83,226,0.12),transparent_40%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:56px_56px]"
      />

      <Header />

      <Hero />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </div>

      <SiteFooter />
    </main>
  )
}
