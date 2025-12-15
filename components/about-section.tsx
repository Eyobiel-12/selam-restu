"use client"

import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/ethiopian-coffee-ceremony-traditional-jebena-clay-.jpg"
                alt="Traditional Ethiopian coffee ceremony"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 md:w-64 md:h-64 overflow-hidden border-8 border-background">
              <img
                src="/injera-flatbread-with-colorful-ethiopian-stews.jpg"
                alt="Traditional Ethiopian dishes"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-8">
              Where Peace Meets <span className="italic text-primary">Flavor</span>
            </h2>
            <div className="space-y-6 text-muted-foreground font-sans font-light leading-relaxed">
              <p>
                Selam, meaning &ldquo;peace&rdquo; in both Tigrinya and Amharic, embodies our philosophy of bringing
                people together through the universal language of food. Our restaurant is a celebration of the rich
                culinary heritage shared between Eritrea and Ethiopia.
              </p>
              <p>
                Every dish we serve tells a story of ancient traditions, passed down through generations. From the
                spongy injera bread to the aromatic berbere spices, we honor authentic recipes while welcoming you into
                our family.
              </p>
              <p>
                Our coffee ceremony is more than a drink—it&apos;s a ritual of connection, friendship, and hospitality
                that has been practiced for centuries in the highlands of East Africa.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-light text-primary">15+</span>
                <span className="text-sm text-muted-foreground font-sans uppercase tracking-wider">
                  Years of Excellence
                </span>
              </div>
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-light text-primary">50+</span>
                <span className="text-sm text-muted-foreground font-sans uppercase tracking-wider">
                  Traditional Dishes
                </span>
              </div>
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-light text-primary">∞</span>
                <span className="text-sm text-muted-foreground font-sans uppercase tracking-wider">Love & Passion</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
