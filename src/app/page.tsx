import { Hero } from "@/components/hero"
import { WorkflowAutomation } from "@/components/workflow-automation"
import { AIAssistant } from "@/components/ai-assistant"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { CaseStudies } from "@/components/case-studies"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { FloatingButtons } from "@/components/floating-buttons"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <WorkflowAutomation />
      <AIAssistant />
      <Services />
      <About />
      <CaseStudies />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
