const dishes = [
  {
    name: "Doro Wat",
    description: "Tender chicken drumstick in spicy berbere sauce with onions, garlic, ginger and hardboiled egg",
    price: "€18.50",
    image: "/ethiopian-doro-wat-chicken-curry-berbere-sauce.jpg",
    category: "Chicken",
  },
  {
    name: "Selam Special Menu",
    description:
      "Mixed platter of three meat and chicken dishes, served with five vegetable side dishes and ayib cheese",
    price: "€24.50",
    image: "/ethiopian-mixed-platter-injera-colorful-stews.jpg",
    category: "Signature",
  },
  {
    name: "Vegetarian Special",
    description: "Pumpkin dish with red lentils, sesame, chickpeas, mixed vegetables, spinach and ayib cheese",
    price: "€21.50",
    image: "/ethiopian-vegetarian-platter-colorful-lentils-vege.jpg",
    category: "Vegetarian",
  },
  {
    name: "Kitfo",
    description:
      "Ethiopian steak tartare seasoned with purified herbed butter sauce & mitmita spice, served with ayib cheese",
    price: "€21.50",
    image: "/ethiopian-kitfo-raw-beef-mitmita-spice.jpg",
    category: "Beef",
  },
  {
    name: "Ye Beg Tibs",
    description: "Succulent pieces of fresh lamb sautéed with onions, green pepper, tomato and rosemary",
    price: "€18.50",
    image: "/ethiopian-lamb-tibs-sauteed-meat-vegetables.jpg",
    category: "Lamb",
  },
  {
    name: "Ethiopian Coffee Ceremony",
    description: "Traditional three-round coffee ceremony prepared and served with full ceremony",
    price: "€15.00",
    image: "/ethiopian-coffee-ceremony-jebena-traditional.jpg",
    category: "Traditional",
  },
]

export function FeaturedDishes() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans mb-4 block">Our Menu</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-secondary-foreground mb-6">
            Signature <span className="italic text-primary">Dishes</span>
          </h2>
          <p className="text-secondary-foreground/70 font-sans font-light max-w-2xl mx-auto">
            Discover the authentic flavors of Eritrea and Ethiopia through our carefully crafted dishes, prepared with
            traditional spices and time-honored recipes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div key={dish.name} className="group bg-card overflow-hidden hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={dish.image || "/placeholder.svg"}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-sans uppercase tracking-wider">
                  {dish.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-medium text-card-foreground">{dish.name}</h3>
                  <span className="text-primary font-sans font-semibold text-lg">{dish.price}</span>
                </div>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block px-8 py-4 border border-primary text-primary text-sm tracking-widest uppercase font-sans hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  )
}
