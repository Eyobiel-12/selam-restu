"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/ethiopian-traditional-food-platter-with-injera-col.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/80 to-secondary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
        <div className="space-y-6">
          <span className="inline-block text-primary text-xs md:text-sm tracking-[0.4em] uppercase font-medium mb-4 animate-fade-in">
            Eritrean & Ethiopian Cuisine
          </span>

          <h1 className="text-6xl md:text-7xl lg:text-8xl text-secondary-foreground font-serif font-bold mb-4 animate-fade-in-up">
            Selam
          </h1>

          <p className="text-secondary-foreground/90 text-xl md:text-2xl font-serif font-medium max-w-2xl mx-auto mb-3 animate-fade-in-up animation-delay-200">
            A peaceful bite of heaven
          </p>

          <p className="text-secondary-foreground/70 text-base md:text-lg max-w-xl mx-auto mb-10 animate-fade-in-up animation-delay-300 leading-relaxed">
            Experience the rich flavors and warm hospitality of East Africa
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-400">
            <Link
              href="/reservation"
              className="px-8 py-4 bg-primary text-primary-foreground text-sm font-medium tracking-wider uppercase hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Reserve Table
            </Link>
            <Link
              href="/menu"
              className="px-8 py-4 border-2 border-secondary-foreground/30 text-secondary-foreground text-sm font-medium tracking-wider uppercase hover:bg-secondary-foreground/10 hover:border-primary transition-all duration-300"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-500">
        <Link
          href="#about"
          className="flex flex-col items-center text-secondary-foreground/60 hover:text-primary transition-colors"
        >
          <span className="text-xs tracking-widest uppercase font-sans mb-2">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </Link>
      </div>
    </section>
  )
}
