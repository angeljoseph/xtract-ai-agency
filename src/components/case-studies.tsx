"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Clock, DollarSign } from "lucide-react"
import { useState, useEffect } from "react"

const caseStudies = [
  {
    title: "E-commerce Giant Automation",
    company: "RetailMax Corp",
    industry: "E-commerce",
    description:
      "Implemented AI-powered inventory management and customer service automation, resulting in significant operational improvements.",
    results: [
      { icon: TrendingUp, metric: "300%", label: "Efficiency Increase" },
      { icon: DollarSign, metric: "$2.5M", label: "Annual Savings" },
      { icon: Clock, metric: "24/7", label: "Automated Operations" },
    ],
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    title: "Healthcare Process Optimization",
    company: "MedTech Solutions",
    industry: "Healthcare",
    description: "Streamlined patient data processing and appointment scheduling with intelligent automation systems.",
    results: [
      { icon: Clock, metric: "75%", label: "Time Reduction" },
      { icon: TrendingUp, metric: "95%", label: "Accuracy Rate" },
      { icon: DollarSign, metric: "$1.8M", label: "Cost Savings" },
    ],
    image: "/placeholder.svg?height=300&width=500",
  },
  {
    title: "Financial Services Revolution",
    company: "FinanceFlow Inc",
    industry: "Finance",
    description:
      "Deployed AI-driven fraud detection and automated compliance reporting for enhanced security and efficiency.",
    results: [
      { icon: TrendingUp, metric: "99.8%", label: "Fraud Detection" },
      { icon: Clock, metric: "90%", label: "Faster Processing" },
      { icon: DollarSign, metric: "$3.2M", label: "Loss Prevention" },
    ],
    image: "/placeholder.svg?height=300&width=500",
  },
]

export function CaseStudies() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            if (!visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll("[data-index]").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [visibleCards])

  return (
    <section className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Success Stories &
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Case Studies
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Discover how we've helped businesses across industries achieve remarkable results through AI automation.
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              data-index={index}
              className={`transition-all duration-1000 delay-${index * 200} ${
                visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <Card className="bg-gray-900/50 border-gray-800 overflow-hidden hover:border-purple-500/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="p-8">
                    <CardHeader className="p-0 mb-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full">
                          {study.industry}
                        </span>
                      </div>
                      <CardTitle className="text-2xl font-bold text-white mb-2">{study.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-lg">{study.company}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <p className="text-slate-300 mb-8 leading-relaxed">{study.description}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        {study.results.map((result, resultIndex) => {
                          const Icon = result.icon
                          return (
                            <div key={resultIndex} className="text-center">
                              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-2">
                                <Icon className="w-5 h-5 text-white" />
                              </div>
                              <div className="text-2xl font-bold text-white mb-1">{result.metric}</div>
                              <div className="text-slate-400 text-sm">{result.label}</div>
                            </div>
                          )
                        })}
                      </div>

                      <Button
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                      >
                        Read Full Case Study
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </div>

                  <div className="relative">
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-800/20 to-transparent"></div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
