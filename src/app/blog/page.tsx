import { Navigation } from "@/components/navigation"
import { FloatingButtons } from "@/components/floating-buttons"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, User, ArrowRight } from "lucide-react"

export default function BlogPage() {
  const posts = [
    {
      title: "The Future of AI Automation in Business",
      excerpt:
        "Explore how AI automation is reshaping industries and what it means for the future of work and business operations.",
      author: "Sarah Chen",
      date: "December 15, 2024",
      category: "AI Trends",
      image: "/placeholder.svg?height=300&width=500",
      readTime: "5 min read",
    },
    {
      title: "10 Processes You Should Automate Right Now",
      excerpt:
        "Discover the most common business processes that can be automated today to save time and reduce costs immediately.",
      author: "Marcus Rodriguez",
      date: "December 12, 2024",
      category: "Automation",
      image: "/placeholder.svg?height=300&width=500",
      readTime: "7 min read",
    },
    {
      title: "ROI of AI Automation: Real Numbers from Our Clients",
      excerpt:
        "See actual ROI data from our clients who implemented AI automation solutions and transformed their operations.",
      author: "Emily Watson",
      date: "December 10, 2024",
      category: "Case Studies",
      image: "/placeholder.svg?height=300&width=500",
      readTime: "6 min read",
    },
    {
      title: "Building Your First AI Chatbot: A Complete Guide",
      excerpt:
        "Step-by-step guide to creating an AI chatbot that can handle customer inquiries and improve user experience.",
      author: "David Kim",
      date: "December 8, 2024",
      category: "Tutorials",
      image: "/placeholder.svg?height=300&width=500",
      readTime: "10 min read",
    },
    {
      title: "AI Ethics in Business Automation",
      excerpt: "Understanding the ethical considerations when implementing AI automation in your business operations.",
      author: "Sarah Chen",
      date: "December 5, 2024",
      category: "AI Ethics",
      image: "/placeholder.svg?height=300&width=500",
      readTime: "8 min read",
    },
    {
      title: "Scaling Your Business with Intelligent Workflows",
      excerpt:
        "Learn how to design and implement intelligent workflows that grow with your business and adapt to changing needs.",
      author: "Marcus Rodriguez",
      date: "December 3, 2024",
      category: "Workflows",
      image: "/placeholder.svg?height=300&width=500",
      readTime: "9 min read",
    },
  ]

  const categories = ["All", "AI Trends", "Automation", "Case Studies", "Tutorials", "AI Ethics", "Workflows"]

  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <FloatingButtons />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-black relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-fuchsia-500/15 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            AI Automation
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Insights
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stay ahead of the curve with the latest insights, trends, and best practices in AI automation and business
            intelligence.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className={
                  index === 0
                    ? "bg-purple-600 hover:bg-purple-700 text-white"
                    : "border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card
                key={index}
                className="bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white hover:text-purple-400 transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300 line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                  >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8">
            Subscribe to our newsletter for the latest AI automation insights and industry updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
