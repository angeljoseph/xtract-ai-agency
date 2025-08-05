"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle, Send } from "lucide-react"
import { useState, useEffect } from "react"

export function AIAssistant() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("ai-assistant-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="ai-assistant-section" className="py-24 bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-fuchsia-500/15 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - AI Assistant Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="mb-8">
              <span className="text-purple-400 font-medium text-sm uppercase tracking-wide">AI Assistant</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 mt-2">Delegate Daily Tasks</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                From managing calendars to drafting emails and summarizing meetings, our AI assistants work around the
                clock to keep your business running smoothly while you focus on what matters most.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-medium">
                  Try AI Assistant
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 px-6 py-3 rounded-full font-medium bg-transparent"
                >
                  View Capabilities
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - Chat Interface */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <Card className="bg-gray-900/80 border-gray-800 p-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">What can I help with?</h3>
                <p className="text-gray-400 text-sm">
                  Whether you want help in customer handling or make business work system fast, give me command.
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-white text-sm">💬 Draft customer response emails</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-white text-sm">📅 Schedule meetings and appointments</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-white text-sm">📊 Generate weekly reports</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="text-white text-sm">🔍 Research market trends</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Type your request..."
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                />
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white p-2">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
