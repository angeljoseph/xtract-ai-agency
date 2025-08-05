"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Brain, Workflow, BarChart3, MessageSquare, Shield } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const services = [
  {
    icon: Bot,
    title: "Intelligent Chatbots",
    description:
      "Deploy AI-powered chatbots that handle customer inquiries 24/7, reducing response times and improving satisfaction.",
    features: ["Natural Language Processing", "Multi-platform Integration", "Learning Capabilities"],
  },
  {
    icon: Workflow,
    title: "Process Automation",
    description:
      "Streamline repetitive tasks and complex workflows with intelligent automation that adapts to your business needs.",
    features: ["Workflow Optimization", "Task Scheduling", "Error Handling"],
  },
  {
    icon: Brain,
    title: "Predictive Analytics",
    description: "Leverage machine learning to forecast trends, optimize operations, and make data-driven decisions.",
    features: ["Trend Analysis", "Risk Assessment", "Performance Optimization"],
  },
  {
    icon: BarChart3,
    title: "Data Intelligence",
    description: "Transform raw data into actionable insights with advanced AI algorithms and visualization tools.",
    features: ["Real-time Analytics", "Custom Dashboards", "Automated Reports"],
  },
  {
    icon: MessageSquare,
    title: "Content Generation",
    description: "Generate high-quality content at scale using advanced AI models tailored to your brand voice.",
    features: ["Multi-format Content", "Brand Consistency", "SEO Optimization"],
  },
  {
    icon: Shield,
    title: "AI Security",
    description:
      "Protect your business with AI-powered security solutions that detect and prevent threats in real-time.",
    features: ["Threat Detection", "Automated Response", "Compliance Monitoring"],
  },
]

export function Services() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1 && !visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [visibleCards])

  return (
    <section className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our AI Automation
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive AI solutions designed to revolutionize your business operations and drive unprecedented
            growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const isVisible = visibleCards.includes(index)

            return (
              <div
                key={index}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`transition-all duration-700 delay-${index * 100} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <Card className="bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 group h-full">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-slate-300">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-slate-400">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
