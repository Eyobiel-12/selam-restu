"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md py-4" : "bg-secondary/95 backdrop-blur-sm py-5",
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-center group">
          <span className="text-3xl md:text-4xl font-serif font-semibold text-primary transition-all duration-300 group-hover:scale-105">
            Selam
          </span>
          <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground">Restaurant</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide uppercase transition-colors duration-300 hover:text-primary relative",
                pathname === link.href ? "text-primary" : "text-foreground",
              )}
            >
              {link.label}
              {pathname === link.href && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary" />}
            </Link>
          ))}
          <Link
            href="/reservation"
            className="ml-4 px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Book Table
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 hover:bg-muted/50 transition-colors rounded-md"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-md border-t border-border transition-all duration-300 overflow-hidden shadow-lg",
          isMobileMenuOpen ? "max-h-96 py-6" : "max-h-0",
        )}
      >
        <nav className="flex flex-col items-center gap-4 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "text-sm font-medium tracking-wide uppercase transition-colors w-full text-center py-2",
                pathname === link.href ? "text-primary" : "text-foreground hover:text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reservation"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 w-full px-6 py-3 bg-primary text-primary-foreground text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-all text-center"
          >
            Book Table
          </Link>
        </nav>
      </div>
    </header>
  )
}
