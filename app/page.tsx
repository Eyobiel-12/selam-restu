import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { GreetingPopup } from "@/components/greeting-popup"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <GreetingPopup />
      <Navigation />
      <HeroSection />

      {/* Quick Links Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-foreground mb-4">
              Discover <span className="text-primary">Selam</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore authentic Eritrean and Ethiopian cuisine, crafted with love and tradition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Link
              href="/about"
              className="group bg-card border border-border hover:border-primary p-8 transition-all duration-300 hover:shadow-lg"
            >
              <h3 className="text-2xl font-serif font-semibold mb-3 group-hover:text-primary transition-colors">
                Our Story
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Learn about our heritage and the passion behind every dish
              </p>
              <span className="text-primary flex items-center gap-2 font-medium">
                Learn More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/menu"
              className="group bg-card border border-border hover:border-primary p-8 transition-all duration-300 hover:shadow-lg"
            >
              <h3 className="text-2xl font-serif font-semibold mb-3 group-hover:text-primary transition-colors">
                View Menu
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Explore our selection of traditional dishes and specialties
              </p>
              <span className="text-primary flex items-center gap-2 font-medium">
                Browse Dishes <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/reservation"
              className="group bg-primary border border-primary p-8 transition-all duration-300 hover:shadow-lg md:col-span-2 lg:col-span-1"
            >
              <h3 className="text-2xl font-serif font-semibold mb-3 text-primary-foreground">Reserve Table</h3>
              <p className="text-primary-foreground/90 mb-4 leading-relaxed">
                Book your experience and join us for an unforgettable meal
              </p>
              <span className="text-primary-foreground flex items-center gap-2 font-medium">
                Book Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
