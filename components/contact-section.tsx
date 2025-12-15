import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans mb-4 block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-secondary-foreground mb-6">
            Visit <span className="italic text-primary">Selam</span>
          </h2>
          <p className="text-secondary-foreground/70 font-sans font-light max-w-2xl mx-auto">
            We&apos;d love to welcome you to our restaurant. Come experience the warmth, hospitality, and authentic
            flavors of East Africa.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map / Image */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] overflow-hidden">
            <img
              src="/cozy-elegant-restaurant-interior-warm-lighting-eth.jpg"
              alt="Selam Restaurant Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-secondary/20" />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-secondary-foreground text-lg mb-2">Address</h4>
                  <p className="text-secondary-foreground/70 font-sans">
                    Eet Café Selam
                    <br />
                    Hoofdstraat 123
                    <br />
                    1234 AB Amsterdam
                    <br />
                    Netherlands
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-secondary-foreground text-lg mb-2">Phone</h4>
                  <a
                    href="tel:+31685419534"
                    className="text-secondary-foreground/70 font-sans hover:text-primary transition-colors"
                  >
                    (06) 85 41 95 34
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-secondary-foreground text-lg mb-2">Email</h4>
                  <a
                    href="mailto:Selamrestaurant75@gmail.com"
                    className="text-secondary-foreground/70 font-sans hover:text-primary transition-colors"
                  >
                    Selamrestaurant75@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-secondary-foreground text-lg mb-2">Opening Hours</h4>
                  <div className="text-secondary-foreground/70 font-sans space-y-1">
                    <p>Daily: 14:00 - 03:00</p>
                    <p className="text-primary">Keuken tot 22:00</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-8 border-t border-secondary-foreground/10">
                <h4 className="font-medium text-secondary-foreground text-lg mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-primary/10 flex items-center justify-center hover:bg-primary group transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-primary/10 flex items-center justify-center hover:bg-primary group transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
