"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GreetingPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show popup after a short delay for better UX
    const timer = setTimeout(() => {
      setIsOpen(true)
      // Trigger animation after mount
      setTimeout(() => setIsVisible(true), 50)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => setIsOpen(false), 300)
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isVisible ? "bg-black/60 backdrop-blur-sm" : "bg-transparent"
      }`}
      onClick={handleClose}
    >
      <div
        className={`relative bg-card border border-border shadow-2xl max-w-md w-full overflow-hidden transition-all duration-300 ${
          isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative top border */}
        <div className="h-2 bg-primary w-full" />

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-10"
          aria-label="Close popup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Tigrinya Greeting */}
          <div className="mb-6">
            <span className="text-5xl md:text-6xl font-serif font-bold text-primary block mb-2">ሰላም</span>
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Selam</span>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-border" />
            <div className="w-2 h-2 bg-primary rotate-45" />
            <div className="h-px w-12 bg-border" />
          </div>

          {/* English Greeting */}
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-foreground mb-4">Welcome & Peace</h2>

          <p className="text-muted-foreground leading-relaxed mb-6">
            "Selam" means peace and greeting in Tigrinya. We welcome you with open hearts to experience the authentic
            flavors and warm hospitality of Eritrean and Ethiopian cuisine.
          </p>

          {/* Tagline */}
          <p className="text-primary font-medium italic mb-8">A peaceful bite of heaven!</p>

          <Button
            onClick={handleClose}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-base font-medium"
          >
            Enter Restaurant
          </Button>
        </div>

        {/* Decorative bottom pattern */}
        <div className="h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
      </div>
    </div>
  )
}
