"use client"

import { Button } from "@/components/ui/button"

export function FloatingButtons() {
  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-3">
      <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-medium shadow-lg">
        Use For Free →
      </Button>
      <Button
        variant="outline"
        className="border-gray-600 text-gray-300 hover:bg-gray-800 px-6 py-3 rounded-full font-medium bg-black/80 backdrop-blur-md shadow-lg"
      >
        Another AI Template →
      </Button>
    </div>
  )
}
