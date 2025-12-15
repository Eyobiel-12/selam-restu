import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Clock, Users, Award, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-secondary-foreground mb-6">
              About Selam
            </h1>
            <p className="text-xl text-secondary-foreground/80 leading-relaxed">
              Where peace meets flavor in every dish
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="/ethiopian-coffee-ceremony-traditional-jebena-clay-.jpg"
                  alt="Ethiopian coffee ceremony"
                  className="w-full aspect-square object-cover"
                />
                <img
                  src="/injera-flatbread-with-colorful-ethiopian-stews.jpg"
                  alt="Traditional dishes"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <div className="pt-8">
                <img
                  src="/cozy-elegant-restaurant-interior-warm-lighting-eth.jpg"
                  alt="Restaurant interior"
                  className="w-full aspect-[3/4] object-cover mb-4"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground">
                Our Heritage, Your <span className="text-primary">Experience</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Selam, meaning "peace" in both Tigrinya and Amharic, embodies our philosophy of bringing people
                  together through the universal language of food. Our restaurant celebrates the rich culinary heritage
                  shared between Eritrea and Ethiopia.
                </p>
                <p>
                  Every dish we serve tells a story of ancient traditions, passed down through generations. From the
                  spongy injera bread to the aromatic berbere spices, we honor authentic recipes while welcoming you
                  into our family with the warmth and hospitality that East Africa is known for.
                </p>
                <p>
                  Our traditional coffee ceremony is more than just a drink—it's a sacred ritual of connection,
                  friendship, and community that has been practiced for centuries in the highlands of East Africa.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <span className="block text-4xl font-serif font-bold text-primary mb-2">15+</span>
              <span className="text-sm text-muted-foreground uppercase tracking-wider">Years of Excellence</span>
            </div>

            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <span className="block text-4xl font-serif font-bold text-primary mb-2">50+</span>
              <span className="text-sm text-muted-foreground uppercase tracking-wider">Traditional Dishes</span>
            </div>

            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <span className="block text-4xl font-serif font-bold text-primary mb-2">100%</span>
              <span className="text-sm text-muted-foreground uppercase tracking-wider">Authentic Recipes</span>
            </div>

            <div className="text-center p-8 bg-card border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <span className="block text-4xl font-serif font-bold text-primary mb-2">∞</span>
              <span className="text-sm text-muted-foreground uppercase tracking-wider">Love & Passion</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
