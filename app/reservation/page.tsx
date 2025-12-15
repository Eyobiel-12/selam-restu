import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ReservationForm } from "@/components/reservation-form"
import { Calendar, Clock, Users, Phone } from "lucide-react"

export default function ReservationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4 block">Book a Table</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-secondary-foreground mb-6">
              Reserve Your Experience
            </h1>
            <p className="text-xl text-secondary-foreground/80 leading-relaxed">
              Join us for an unforgettable dining experience
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-16">
            {/* Form Section */}
            <div>
              <ReservationForm />
            </div>

            {/* Info Section - Below Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-8">Plan Your Visit</h2>
              <p className="text-muted-foreground leading-relaxed mb-10">
                Whether it's a romantic dinner, a family gathering, or a celebration with friends, we'll make your visit
                special. Reserve your table today and experience the warmth of East African hospitality.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 p-6 bg-card border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Opening Days</h4>
                    <p className="text-muted-foreground">Daily</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-card border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Opening Hours</h4>
                    <div className="text-muted-foreground space-y-1">
                      <p>Daily: 14:00 - 03:00</p>
                      <p className="text-primary text-sm mt-1">Keuken tot 22:00</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-card border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Group Reservations</h4>
                    <p className="text-muted-foreground">Available for 10+ guests</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Perfect for celebrations, corporate events, and special occasions
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-card border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Need Help?</h4>
                    <p className="text-muted-foreground mb-2">Call us directly for immediate assistance</p>
                    <a href="tel:+31685419534" className="text-primary font-medium hover:underline">
                      (06) 85 41 95 34
                    </a>
                  </div>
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
