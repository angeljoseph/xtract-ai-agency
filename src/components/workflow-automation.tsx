"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, Clock, X, User, Calendar, DollarSign } from "lucide-react"
import { useState, useEffect } from "react"

const tasks = [
  {
    icon: User,
    title: "Social media post",
    status: "Canceled by user",
    statusType: "canceled",
  },
  {
    icon: CheckCircle,
    title: "Lead list",
    status: "70% prepared",
    statusType: "progress",
  },
  {
    icon: Clock,
    title: "Payment reminder",
    status: "sent to selected clients",
    statusType: "completed",
  },
  {
    icon: DollarSign,
    title: "Payroll management",
    status: "Due on first July",
    statusType: "pending",
  },
  {
    icon: Calendar,
    title: "Employee Tracking",
    status: "",
    statusType: "inactive",
  },
]

export function WorkflowAutomation() {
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

    const element = document.getElementById("workflow-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="workflow-section" className="py-24 bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-fuchsia-500/15 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Task Management Interface */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <Card className="bg-gray-900/80 border-gray-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">AI Tasks</h3>
                <span className="text-gray-400 text-sm">Waiting for approval</span>
              </div>

              <div className="space-y-4">
                {tasks.map((task, index) => {
                  const Icon = task.icon
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-gray-300" />
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">{task.title}</div>
                          {task.status && (
                            <div
                              className={`text-xs ${
                                task.statusType === "canceled"
                                  ? "text-red-400"
                                  : task.statusType === "progress"
                                    ? "text-blue-400"
                                    : task.statusType === "completed"
                                      ? "text-green-400"
                                      : "text-gray-400"
                              }`}
                            >
                              {task.status}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {task.statusType === "canceled" && <X className="w-4 h-4 text-red-400" />}
                        {task.statusType === "completed" && <CheckCircle className="w-4 h-4 text-green-400" />}
                        {task.statusType === "progress" && <Clock className="w-4 h-4 text-blue-400" />}
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>

          {/* Right side - Workflow Automation Content */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="mb-8">
              <span className="text-purple-400 font-medium text-sm uppercase tracking-wide">Workflow Automation</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 mt-2">Automate repetitive tasks</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                We help you streamline internal operations by automating manual workflows like data entry, reporting,
                and approval chains saving time and cutting down errors.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-medium">
                  Internal Task Bots
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 px-6 py-3 rounded-full font-medium bg-transparent"
                >
                  100+ Automations
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
