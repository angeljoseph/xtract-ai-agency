"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center mr-3">
                <span className="text-black font-bold text-sm">X</span>
              </div>
              <span className="text-white text-xl font-bold">XTRACT</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="/"
                className="text-white hover:text-purple-400 px-3 py-2 text-sm font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-300 hover:text-purple-400 px-3 py-2 text-sm font-medium transition-colors"
              >
                About
              </Link>
              <Link
                href="/blog"
                className="text-gray-300 hover:text-purple-400 px-3 py-2 text-sm font-medium transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-gray-300 hover:text-purple-400 px-3 py-2 text-sm font-medium transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-medium">
              Book a call
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white p-2">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/95 backdrop-blur-md">
              <Link href="/" className="text-white block px-3 py-2 text-base font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium">
                About
              </Link>
              <Link href="/blog" className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-300 hover:text-white block px-3 py-2 text-base font-medium">
                Contact
              </Link>
              <div className="pt-4">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-medium w-full">
                  Book a call
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
