import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4 block">Get in Touch</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-secondary-foreground mb-6">
              Visit Selam
            </h1>
            <p className="text-xl text-secondary-foreground/80 leading-relaxed">
              We'd love to welcome you to our restaurant
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Restaurant Image */}
            <div className="relative h-[500px] lg:h-auto overflow-hidden">
              <img
                src="/cozy-elegant-restaurant-interior-warm-lighting-eth.jpg"
                alt="Selam Restaurant Interior"
                className="w-full h-full object-cover shadow-lg"
              />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-6 p-6 bg-card border border-border hover:border-primary transition-colors">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-foreground text-xl mb-2">Location</h4>
                  <p className="text-muted-foreground">
                    Eet Café Selam
                    <br />
                    Bredaseweg 47
                    <br />
                    5038 NA Tilburg
                    <br />
                    Netherlands
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 p-6 bg-card border border-border hover:border-primary transition-colors">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-foreground text-xl mb-2">Phone</h4>
                  <a
                    href="tel:+31685419534"
                    className="text-muted-foreground hover:text-primary transition-colors text-lg"
                  >
                    06 85 41 95 34
                  </a>
                  <p className="text-sm text-muted-foreground mt-1">Available during opening hours</p>
                </div>
              </div>

              <div className="flex items-start gap-6 p-6 bg-card border border-border hover:border-primary transition-colors">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-foreground text-xl mb-2">Email</h4>
                  <a
                    href="mailto:selamrestaurant75@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    selamrestaurant75@gmail.com
                  </a>
                  <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-6 p-6 bg-card border border-border hover:border-primary transition-colors">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-foreground text-xl mb-2">Opening Hours</h4>
                  <div className="text-muted-foreground space-y-1">
                    <p>Daily: 14:00 - 03:00</p>
                    <p className="text-primary font-medium mt-2">Keuken tot 22:00</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-border">
                <h4 className="font-serif font-semibold text-foreground text-xl mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-14 h-14 bg-primary/10 flex items-center justify-center hover:bg-primary group transition-all duration-300 shadow-sm hover:shadow-md"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="w-14 h-14 bg-primary/10 flex items-center justify-center hover:bg-primary group transition-all duration-300 shadow-sm hover:shadow-md"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
