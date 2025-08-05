"use client"

import { Button } from "@/components/ui/button"
import { Bot, Zap, Target } from "lucide-react"
import { useState, useEffect } from "react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-32 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-1/3 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating icons */}
        <div className="absolute top-20 left-10 animate-float">
          <Bot className="w-8 h-8 text-blue-400/60" />
        </div>
        <div className="absolute top-32 right-20 animate-float delay-1000">
          <Zap className="w-6 h-6 text-purple-400/60" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float delay-500">
          <Target className="w-7 h-7 text-cyan-400/60" />
        </div>

        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-600 text-white text-sm font-medium mb-8">
            <span className="bg-white text-purple-600 px-2 py-1 rounded-full text-xs font-bold mr-2">New</span>
            Automated Lead Generation
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Intelligent Automation for
            <span className="block">Modern Businesses.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Xtract brings AI automation to your fingertips & streamline tasks.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-full">
              Get in touch →
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg font-semibold rounded-full bg-transparent"
            >
              View services
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-slate-400">Processes Automated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">95%</div>
              <div className="text-slate-400">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-slate-400">AI Operations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
