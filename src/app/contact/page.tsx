import { Navigation } from "@/components/navigation"
import { FloatingButtons } from "@/components/floating-buttons"
import { Footer } from "@/components/footer"
import { Contact } from "@/components/contact"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <FloatingButtons />

      {/* Hero Section */}
      <section className="pt-24 pb-8 bg-black relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-fuchsia-500/15 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Get In
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your business with AI automation? Let's discuss your needs and create a custom solution.
          </p>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
