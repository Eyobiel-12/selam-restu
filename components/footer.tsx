import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-secondary py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-4xl font-serif font-semibold text-primary">Selam</span>
              <span className="block text-xs tracking-[0.25em] uppercase text-muted-foreground mt-1">Restaurant</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Experience the authentic flavors of Eritrea and Ethiopia. Our restaurant brings the warmth of East African
              hospitality and centuries-old culinary traditions to your table.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-muted-foreground text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <a
                  href="tel:+31685419534"
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  06 85 41 95 34
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <a
                  href="mailto:selamrestaurant75@gmail.com"
                  className="text-muted-foreground text-sm hover:text-primary transition-colors break-all"
                >
                  selamrestaurant75@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  Bredaseweg 47
                  <br />
                  5038 NA Tilburg
                </span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Hours</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Daily: 14:00 - 03:00</p>
              <p className="text-primary">Keuken tot 22:00</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Selam Restaurant. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">Authentic East African Cuisine</p>
        </div>
      </div>
    </footer>
  )
}
