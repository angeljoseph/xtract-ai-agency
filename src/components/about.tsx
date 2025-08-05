"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, Users, Award, Lightbulb } from "lucide-react"
import { useState, useEffect } from "react"

export function About() {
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

    const element = document.getElementById("about-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const achievements = [
    { icon: Users, number: "200+", label: "Happy Clients" },
    { icon: Award, number: "50+", label: "Awards Won" },
    { icon: Lightbulb, number: "1000+", label: "Projects Completed" },
    { icon: CheckCircle, number: "99%", label: "Success Rate" },
  ]

  return (
    <section id="about-section" className="py-24 bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Leading the Future of
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AI Automation
              </span>
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              At Xtract, we're not just building automation solutions – we're crafting the future of intelligent
              business operations. Our team of AI experts and automation specialists work tirelessly to deliver
              cutting-edge solutions that transform how businesses operate.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Advanced AI algorithms tailored to your industry",
                "Seamless integration with existing systems",
                "Continuous learning and optimization",
                "24/7 support and monitoring",
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{item}</span>
                </div>
              ))}
            </div>

            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold">
              Learn More About Us
            </Button>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <div
                    key={index}
                    className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-2">{achievement.number}</div>
                    <div className="text-slate-400">{achievement.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
