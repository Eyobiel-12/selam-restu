import { cn } from "@/lib/utils"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"

// Menu data extracted from user's menu images
const menuCategories = [
  {
    name: "Appetizers & Starters",
    items: [
      {
        name: "Samosa",
        description:
          "Thin triangular dough stuffed with spiced vegetables and herbs or lentils, lightly deep fried until golden brown",
        price: "€5.00",
        category: "Starter",
      },
      {
        name: "Kateña",
        description: "Injera soaked in spiced chili powder and clarified butter",
        price: "€4.50",
        category: "Starter",
      },
      {
        name: "Selam's Salad",
        description: "Fresh salad with cucumber, onion, tomato, and homemade dressing",
        price: "€5.00",
        category: "Starter",
      },
    ],
  },
  {
    name: "Chicken Dishes (ደሮ)",
    image: "/ethiopian-doro-wat-chicken-curry-berbere-sauce.jpg",
    items: [
      {
        name: "ዱብሮ ደሮ (Chicken Curry)",
        description: "Tender chicken drumstick in spicy berbere sauce with onions, garlic, ginger and hardboiled egg",
        price: "€18.50",
        category: "Chicken",
      },
      {
        name: "ናይ ደሮ ኣልቻ (Chicken Alicha)",
        description: "Chicken drumstick in mild turmeric sauce with onions, garlic, ginger and hardboiled egg",
        price: "€18.50",
        category: "Chicken",
      },
    ],
  },
  {
    name: "Beef Specialties (ሰጋ)",
    image: "/images/image.png",
    items: [
      {
        name: "Selam Special Menu",
        description:
          "Mixed platter of three meat and chicken dishes, served with five vegetable side dishes and ayib cheese",
        price: "€24.50",
        category: "Signature",
      },
      {
        name: "Keyh Xbhi (Red Meat Stew)",
        description: "Tender beef cubes simmered in rich berbere sauce with traditional Ethiopian spices",
        price: "€17.50",
        category: "Beef",
      },
      {
        name: "Yeshekla Tibs (Clay Pot Tibs)",
        description:
          "Tender beef marinated with special sauce, sizzling with onion, rosemary, jalapeño and fresh garlic",
        price: "€19.00",
        category: "Beef",
      },
      {
        name: "Gored Gored (Raw Beef)",
        description: "Cubed tender beef marinated with purified herbed butter sauce and blended spicy pepper",
        price: "€18.50",
        category: "Beef",
      },
      {
        name: "Selam Special Kitfo",
        description:
          "Ethiopian steak tartare seasoned with purified herbed butter sauce & mitmita spice, served with ayib cheese",
        price: "€21.50",
        category: "Beef",
      },
    ],
  },
  {
    name: "Lamb Dishes (በግ)",
    image: "/ethiopian-lamb-tibs-sauteed-meat-vegetables.jpg",
    items: [
      {
        name: "Ye Beg Tibs (Lamb Tibs)",
        description: "Succulent pieces of fresh lamb sautéed with onions, green pepper, tomato and rosemary",
        price: "€18.50",
        category: "Lamb",
      },
      {
        name: "Awaze Tibs (Spicy Lamb Tibs)",
        description:
          "Succulent pieces of fresh lamb sautéed with hot pepper, onions, green pepper, tomato and rosemary",
        price: "€17.00",
        category: "Lamb",
      },
      {
        name: "Gomen Besiga (Lamb with Collard)",
        description: "Lamb cooked with kale, purified herbed butter, garlic, ginger, onions and green pepper",
        price: "€18.50",
        category: "Lamb",
      },
      {
        name: "Alicha Siga Wot (Mild Lamb Stew)",
        description: "Lamb stew in mild purified herbed butter sauce with onion, garlic, ginger and turmeric",
        price: "€18.00",
        category: "Lamb",
      },
      {
        name: "Qey Siga Wot (Spicy Lamb Stew)",
        description: "Hot and spicy lamb stew in hot and thick berbere sauce and purified herbed butter",
        price: "€18.00",
        category: "Lamb",
      },
    ],
  },
  {
    name: "Vegetarian Dishes (ናይ ጸጋም)",
    image: "/ethiopian-vegetarian-platter-colorful-lentils-vege.jpg",
    items: [
      {
        name: "Vegetarian Special (ከርሕኩቱ)",
        description: "Pumpkin dish with red lentils, sesame, chickpeas, mixed vegetables, spinach and ayib cheese",
        price: "€21.50",
        category: "Vegetarian",
      },
      {
        name: "Yeduba Wot (Pumpkin Stew)",
        description:
          "Cooked pumpkin with Ethiopian spices, served with injera, ayib cheese, vegetables, lentils, beetroots and salad",
        price: "€17.00",
        category: "Vegetarian",
      },
      {
        name: "Tegamino (Clay Pot Chickpeas)",
        description: "Roasted and powdered chickpeas (Shuro) simmered in our unique clay pot with mild berbere sauce",
        price: "€17.50",
        category: "Vegetarian",
      },
      {
        name: "Yemisir Wot (Red Lentil Stew)",
        description: "Pureed red split lentils simmered in our own spicy berbere sauce",
        price: "€15.50",
        category: "Vegetarian",
      },
      {
        name: "Kik Alicha (Yellow Split Peas)",
        description: "Yellow split peas cooked with turmeric, ginger, and mild spices",
        price: "€15.50",
        category: "Vegetarian",
      },
      {
        name: "Gomen Wot (Collard Greens)",
        description: "Chopped collard greens simmered with onions, garlic, ginger and traditional Ethiopian spices",
        price: "€16.50",
        category: "Vegetarian",
      },
      {
        name: "Atakilit Wot (Mixed Vegetables)",
        description: "Cabbage, carrots and potatoes simmered with onions, garlic and ginger",
        price: "€17.50",
        category: "Vegetarian",
      },
    ],
  },
  {
    name: "Breakfast & Lunch",
    items: [
      {
        name: "Banie Mis Formaggio (Cheese Sandwich)",
        description: "Cheese sandwich",
        price: "€4.00",
        category: "Breakfast",
      },
      {
        name: "Banie Mis Inkaqho",
        description: "Fried egg sandwich with onion, tomato and Spanish peppers",
        price: "€7.30",
        category: "Breakfast",
      },
      {
        name: "Frittata",
        description: "Fried eggs prepared with onion, tomato, peppers and Spanish peppers",
        price: "€15.00",
        category: "Breakfast",
      },
      {
        name: "Ful (with bread)",
        description: "Mashed fava beans prepared with onion, olive oil, tomato and served with bread",
        price: "€14.50",
        category: "Breakfast",
      },
      {
        name: "Ful (ሙድሽን)",
        description: "Mashed fava beans with onion, olive oil, feta cheese, egg, tomato and served with bread",
        price: "€14.50",
        category: "Breakfast",
      },
      {
        name: "Kitcha Fit Fit",
        description: "Fresh crispy East African bread, prepared with spiced chili powder and clarified butter",
        price: "€14.50",
        category: "Breakfast",
      },
      {
        name: "Injera Fit Fit Zigni",
        description: "A spicy beef stew mixed with injera bread",
        price: "€17.00",
        category: "Lunch",
      },
      {
        name: "Special Fata",
        description: "Special mixed dish",
        price: "€15.00",
        category: "Lunch",
      },
      {
        name: "Spagehetti",
        description: "Italian pasta with Ethiopian twist",
        price: "€17.00",
        category: "Lunch",
      },
    ],
  },
  {
    name: "Traditional Beverages",
    image: "/images/image.png",
    items: [
      {
        name: "Tej (ሜድ)",
        description: "Traditional Ethiopian honey wine, homemade according to ancient recipes",
        price: "€4.00/glass",
        category: "Traditional",
      },
      {
        name: "Ethiopian & Eritrean Coffee",
        description:
          "Traditional three-round coffee ceremony prepared and served with full ceremony. Please order in advance.",
        price: "€15.00",
        category: "Traditional",
      },
      {
        name: "Ethiopian & Eritrean Tea",
        description: "Traditional tea blend with aromatic spices and herbs",
        price: "€2.80",
        category: "Traditional",
      },
      {
        name: "Fresh East African Coffee (2 persons)",
        description: "Freshly brewed traditional East African coffee",
        price: "€17.50",
        category: "Traditional",
      },
      {
        name: "Fresh East African Coffee (3 persons)",
        description: "Freshly brewed traditional East African coffee",
        price: "€18.50",
        category: "Traditional",
      },
      {
        name: "Fresh East African Coffee (4 persons)",
        description: "Freshly brewed traditional East African coffee",
        price: "€19.50",
        category: "Traditional",
      },
    ],
  },
  {
    name: "Desserts & Fruit Shakes",
    items: [
      {
        name: "Citroenvrucht met Citroenjijs",
        description: "Frozen lemon with lemon ice cream",
        price: "€6.00",
        category: "Dessert",
      },
      {
        name: "Sinaasappel met Sinaasappeljijs",
        description: "Frozen orange with orange ice cream",
        price: "€6.00",
        category: "Dessert",
      },
      {
        name: "Cocos met Cocos Ijs",
        description: "Frozen coconut with coconut ice cream",
        price: "€6.00",
        category: "Dessert",
      },
      {
        name: "Huis Gebakken Chocolade Brownie",
        description: "Home baked chocolate brownie",
        price: "€5.00",
        category: "Dessert",
      },
      {
        name: "Baklava (2 Stuks)",
        description: "Turkish pastry (2 pieces)",
        price: "€4.50",
        category: "Dessert",
      },
      {
        name: "Baklava met Ijs",
        description: "Turkish pastry with ice cream",
        price: "€5.00",
        category: "Dessert",
      },
      {
        name: "Tiramisu",
        description: "Classic Italian dessert",
        price: "€4.50",
        category: "Dessert",
      },
      {
        name: "Aardbei Fruit Shake",
        description: "Strawberry fruit shake",
        price: "€6.25",
        category: "Shake",
      },
      {
        name: "Banaan Fruit Shake",
        description: "Banana fruit shake",
        price: "€6.00",
        category: "Shake",
      },
      {
        name: "Avocado Fruit Shake",
        description: "Avocado fruit shake",
        price: "€6.25",
        category: "Shake",
      },
      {
        name: "Mango Fruit Shake",
        description: "Mango fruit shake",
        price: "€6.25",
        category: "Shake",
      },
      {
        name: "Juice Special",
        description: "Mixed juice with strawberry, banana, avocado & mango",
        price: "€7.50",
        category: "Shake",
      },
    ],
  },
  {
    name: "Specialty Beers",
    image: "/images/image.png",
    items: [
      {
        name: "Melotti (Asmara)",
        description: "Eritrean beer from Asmara",
        price: "€4.00",
        category: "Beer",
      },
      {
        name: "Jupiler",
        description: "Belgian beer",
        price: "€3.00",
        category: "Beer",
      },
      {
        name: "Hertog Jan",
        description: "Dutch premium lager",
        price: "€3.00",
        category: "Beer",
      },
      {
        name: "Heineken",
        description: "Dutch lager",
        price: "€3.00",
        category: "Beer",
      },
      {
        name: "Leffe",
        description: "Belgian abbey beer",
        price: "€3.00",
        category: "Beer",
      },
      {
        name: "St. George (Pilsener)",
        description:
          "Lager-type beer made from expertly selected malts, premium blends of hops, and pure processed highland water. Moderated bitterness level, slight essence of grain",
        price: "€4.00",
        category: "Ethiopian Beer",
      },
      {
        name: "Walia (Pilsener)",
        description: "Walia beer from Ethiopia is a light lager and is brewed with pure barley malt",
        price: "€4.00",
        category: "Ethiopian Beer",
      },
      {
        name: "Bedele (Pilsener)",
        description:
          "High quality rich full-flavoured 5.5% alcohol lager beer brewed with the best quality, fermented with two types of hops, 100% natural ingredients — Ethiopia's special",
        price: "€4.00",
        category: "Ethiopian Beer",
      },
      {
        name: "Habesha (Pilsener)",
        description: "Natural mineral water, barley malt, wheat and hops",
        price: "€4.00",
        category: "Ethiopian Beer",
      },
    ],
  },
  {
    name: "Wines",
    image: "/images/image.png",
    items: [
      {
        name: "Cabernet",
        description: "Full-bodied red wine",
        price: "€23.95",
        category: "Red Wine",
      },
      {
        name: "Sauvignon",
        description: "Rich red wine",
        price: "€23.95",
        category: "Red Wine",
      },
      {
        name: "Port",
        description: "Sweet fortified wine",
        price: "€23.95",
        category: "Red Wine",
      },
      {
        name: "Merlot (Dry Red) - Ethiopische Rift Valley",
        description:
          "Full bodied ruby red wine with a rounded palate and with slight notes of dry roasted coffee. Glass €7.50 / Bottle €35.00",
        price: "Glass: €7.50 / Bottle: €35.00",
        category: "Ethiopian Wine",
      },
      {
        name: "Cabernet Sauvignon (Dry Red) - Ethiopische Rift Valley",
        description:
          "Medium bodied deep red colored wine with flavors of pepper and berries with a supple and well-rounded palate. Glass €7.50 / Bottle €35.00",
        price: "Glass: €7.50 / Bottle: €35.00",
        category: "Ethiopian Wine",
      },
      {
        name: "Syrah (Dry Red) - Ethiopische Rift Valley",
        description:
          "Full bodied ruby red wine with a rounded palate and with slight notes of dry roasted coffee. Glass €7.50 / Bottle €35.00",
        price: "Glass: €7.50 / Bottle: €35.00",
        category: "Ethiopian Wine",
      },
      {
        name: "Chardonnay (Dry White) - Ethiopische Rift Valley",
        description:
          "Flavors of peach and apricot. Grips and refreshing with dominant aromas of honey. Glass €7.50 / Bottle €35.00",
        price: "Glass: €7.50 / Bottle: €35.00",
        category: "Ethiopian Wine",
      },
      {
        name: "Tej-Honeywine (Sweet Yellow)",
        description:
          "Flavors of peach and apricot. Grips and refreshing with dominant aromas of honey. Glass €15.00 / Bottle €30.00",
        price: "Glass: €15.00 / Bottle: €30.00",
        category: "Honey Wine",
      },
      {
        name: "Merlot - Franse Wijnen",
        description:
          "Soepel rood fruitige en zachte wijn met aroma's van o.a. zwarte bessen. Glass €7.00 / Bottle €35.00",
        price: "Glass: €7.00 / Bottle: €35.00",
        category: "French Wine",
      },
      {
        name: "Traditional - Franse Wijnen",
        description: "Soepel rood fruitige wijn met aroma's van zwarte bes, licht kruidig. Glass €7.00 / Bottle €35.00",
        price: "Glass: €7.00 / Bottle: €35.00",
        category: "French Wine",
      },
      {
        name: "Moscato (Sweet) - Amerikaanse Wijnen",
        description:
          "Een zoete en fruitige witte wijn met tonen van ananas, perzik en oranje bloesem. Glass €7.00 / Bottle €30.00",
        price: "Glass: €7.00 / Bottle: €30.00",
        category: "American Wine",
      },
      {
        name: "Sauvignon Blanc - Amerikaanse Wijnen",
        description:
          "Een frisse en bloemige witte wijn met tonen van groene appel, perzik en een vleugje van citrus. Glass €7.00 / Bottle €30.00",
        price: "Glass: €7.00 / Bottle: €30.00",
        category: "American Wine",
      },
      {
        name: "Pinot Grigio - Amerikaanse Wijnen",
        description:
          "Een frisse, fruitige witte wijn met de smaak van meloen en tonen van citrusvruchten. Glass €7.00 / Bottle €30.00",
        price: "Glass: €7.00 / Bottle: €30.00",
        category: "American Wine",
      },
      {
        name: "Chardonnay - Amerikaanse Wijnen",
        description:
          "Een rijke witte wijn met tonen van perzik en een vleugje honing en vanille. Glass €7.00 / Bottle €30.00",
        price: "Glass: €7.00 / Bottle: €30.00",
        category: "American Wine",
      },
      {
        name: "White Zinfandel (Rosé) - Amerikaanse Wijnen",
        description: "Een prachtige fruitige wijn met kersen- en frambozensmaak. Glass €7.00 / Bottle €30.00",
        price: "Glass: €7.00 / Bottle: €30.00",
        category: "American Wine",
      },
      {
        name: "Merlot - Amerikaanse Wijnen",
        description:
          "Een soepele en aromatische rode wijn met tonen van bosvruchten en frambozen. Glass €7.00 / Bottle €30.00",
        price: "Glass: €7.00 / Bottle: €30.00",
        category: "American Wine",
      },
    ],
  },
  {
    name: "Spirits",
    items: [
      {
        name: "Blue Label Whisky",
        description: "",
        price: "€24.00",
        category: "Whisky",
      },
      {
        name: "Green Label Whisky",
        description: "",
        price: "€7.00",
        category: "Whisky",
      },
      {
        name: "Gold Label Whisky",
        description: "",
        price: "€7.00",
        category: "Whisky",
      },
      {
        name: "Double Black Whisky",
        description: "",
        price: "€6.00",
        category: "Whisky",
      },
      {
        name: "Black Label Whisky",
        description: "",
        price: "€6.00",
        category: "Whisky",
      },
      {
        name: "Red Label Whisky",
        description: "",
        price: "€5.00",
        category: "Whisky",
      },
      {
        name: "Dimpel Golden Whisky",
        description: "",
        price: "€5.00",
        category: "Whisky",
      },
      {
        name: "Jack Daniel's Whisky",
        description: "",
        price: "€5.00",
        category: "Whisky",
      },
      {
        name: "Captain Morgan Rum",
        description: "",
        price: "€5.00",
        category: "Rum",
      },
      {
        name: "Grey Goose Vodka",
        description: "",
        price: "€8.00",
        category: "Vodka",
      },
      {
        name: "Belvedere Vodka",
        description: "",
        price: "€8.00",
        category: "Vodka",
      },
      {
        name: "Dutch Vodka Kilos",
        description: "",
        price: "€7.00",
        category: "Vodka",
      },
      {
        name: "Three Sixty Vodka",
        description: "",
        price: "€5.00",
        category: "Vodka",
      },
      {
        name: "Smirnoff Vodka",
        description: "",
        price: "€5.00",
        category: "Vodka",
      },
      {
        name: "Poliakov Vodka",
        description: "",
        price: "€5.00",
        category: "Vodka",
      },
      {
        name: "Tequila Rose Shot",
        description: "",
        price: "€5.00",
        category: "Shot",
      },
      {
        name: "Bailey's Shot",
        description: "",
        price: "€5.00",
        category: "Shot",
      },
      {
        name: "Tequila Silver Shot",
        description: "",
        price: "€5.00",
        category: "Shot",
      },
      {
        name: "Jägermeister Shot",
        description: "",
        price: "€5.00",
        category: "Shot",
      },
      {
        name: "Bacardi Bianca Rum",
        description: "",
        price: "€6.00",
        category: "Rum",
      },
      {
        name: "Bacardi Ras Rum",
        description: "",
        price: "€6.00",
        category: "Rum",
      },
      {
        name: "Liquor 43",
        description: "",
        price: "€5.00",
        category: "Liqueur",
      },
      {
        name: "Bailey's Liqueur",
        description: "",
        price: "€5.00",
        category: "Liqueur",
      },
      {
        name: "Safari Liqueur",
        description: "",
        price: "€5.00",
        category: "Liqueur",
      },
      {
        name: "Martini Liqueur",
        description: "",
        price: "€5.00",
        category: "Liqueur",
      },
      {
        name: "Malibu Liqueur",
        description: "",
        price: "€5.00",
        category: "Liqueur",
      },
      {
        name: "Passoa Liqueur",
        description: "",
        price: "€5.00",
        category: "Liqueur",
      },
      {
        name: "Hennessy Cognac",
        description: "",
        price: "€7.00",
        category: "Cognac",
      },
      {
        name: "Remy Martin Cognac",
        description: "",
        price: "€7.00",
        category: "Cognac",
      },
    ],
  },
]

export default function MenuPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4 block">Our Menu</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-secondary-foreground mb-6">
              Traditional Flavors
            </h1>
            <p className="text-xl text-secondary-foreground/80 leading-relaxed">
              Discover authentic Eritrean and Ethiopian cuisine crafted with passion
            </p>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          {menuCategories.map((category, index) => (
            <div key={category.name} className={cn("mb-20", index !== 0 && "pt-20 border-t border-border")}>
              <div className="max-w-6xl mx-auto">
                {/* Category Header */}
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
                    {category.name}
                  </h2>
                  {category.image && (
                    <div className="max-w-xl mx-auto mt-8 mb-8">
                      
                    </div>
                  )}
                </div>

                {/* Menu Items */}
                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="bg-card border border-border p-6 hover:border-primary transition-colors group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                              {item.name}
                            </h3>
                            <Badge variant="secondary" className="text-xs">
                              {item.category}
                            </Badge>
                          </div>
                          {item.description && (
                            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                          )}
                        </div>
                        <span className="text-primary font-semibold text-lg whitespace-nowrap">{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
