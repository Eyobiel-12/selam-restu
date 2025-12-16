'use client'

import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Search, X, Filter, Grid3x3, List, SlidersHorizontal } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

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

// Flatten all items for filtering
const allItems = menuCategories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryName: category.name,
  }))
)

// Get unique categories
const uniqueCategories = Array.from(new Set(allItems.map((item) => item.category)))

// Price range helper
const parsePrice = (price: string): number => {
  const match = price.match(/€(\d+\.?\d*)/)
  return match ? parseFloat(match[1]) : 0
}

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  // Filter items
  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      // Search filter
      const matchesSearch =
        searchQuery === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())

      // Category filter
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(item.category)

      // Price filter
      const itemPrice = parsePrice(item.price)
      const matchesPrice = itemPrice >= priceRange[0] && itemPrice <= priceRange[1]

      return matchesSearch && matchesCategory && matchesPrice
    })
  }, [searchQuery, selectedCategories, priceRange])

  // Group filtered items by category
  const groupedItems = useMemo(() => {
    const grouped: Record<string, typeof allItems> = {}
    filteredItems.forEach((item) => {
      if (!grouped[item.categoryName]) {
        grouped[item.categoryName] = []
      }
      grouped[item.categoryName].push(item)
    })
    return grouped
  }, [filteredItems])

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategories([])
    setPriceRange([0, 50])
  }

  const hasActiveFilters = searchQuery !== "" || selectedCategories.length > 0 || priceRange[1] < 50

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase font-medium mb-3 sm:mb-4 block">
              Our Menu
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-secondary-foreground mb-4 sm:mb-6">
              Traditional Flavors
            </h1>
            <p className="text-base sm:text-xl text-secondary-foreground/80 leading-relaxed px-2">
              Discover authentic Eritrean and Ethiopian cuisine crafted with passion
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
          <div className="max-w-7xl mx-auto">
            {/* Search and Controls */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-3 sm:mb-4">
              {/* Search Input */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 sm:pl-10 pr-9 sm:pr-10 h-10 sm:h-11 text-sm sm:text-base"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors touch-manipulation"
                    aria-label="Clear search"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className="h-10 sm:h-11 w-10 sm:w-11 touch-manipulation"
                  aria-label="Grid view"
                >
                  <Grid3x3 className="size-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className="h-10 sm:h-11 w-10 sm:w-11 touch-manipulation"
                  aria-label="List view"
                >
                  <List className="size-4" />
                </Button>
                <Button
                  variant={showFilters ? "default" : "outline"}
                  size="icon"
                  onClick={() => setShowFilters(!showFilters)}
                  className="h-10 sm:h-11 w-10 sm:w-11 touch-manipulation"
                  aria-label="Toggle filters"
                >
                  <SlidersHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* Category Filters - Scrollable on Mobile */}
            <div className="mb-3 sm:mb-4">
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6 scrollbar-hide">
                {uniqueCategories.map((category) => (
                  <Badge
                    key={category}
                    variant={selectedCategories.includes(category) ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer transition-all hover:scale-105 shrink-0 touch-manipulation text-xs sm:text-sm px-2.5 sm:px-3 py-1 sm:py-1.5",
                      selectedCategories.includes(category) && "bg-primary text-primary-foreground"
                    )}
                    onClick={() => toggleCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Advanced Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-border">
                    <div className="flex-1 min-w-0">
                      <label className="text-xs sm:text-sm font-medium mb-2 sm:mb-3 block">
                        Price Range: €{priceRange[0]} - €{priceRange[1]}
                      </label>
                      <Slider
                        value={priceRange}
                        onValueChange={(value) => setPriceRange([value[0], value[1]])}
                        min={0}
                        max={50}
                        step={1}
                        className="w-full touch-manipulation"
                      />
                    </div>
                    {hasActiveFilters && (
                      <Button 
                        variant="outline" 
                        onClick={clearFilters} 
                        className="h-10 sm:h-11 self-start sm:self-end w-full sm:w-auto touch-manipulation text-sm"
                      >
                        <X className="size-4 mr-2" />
                        Clear Filters
                      </Button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results Count */}
            <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-muted-foreground flex flex-wrap items-center gap-2">
              <span>
                Showing {filteredItems.length} of {allItems.length} items
              </span>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="h-auto p-1 sm:p-0 text-primary hover:text-primary/80 touch-manipulation text-xs sm:text-sm"
                >
                  Clear all
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-8 sm:py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          {Object.keys(groupedItems).length === 0 ? (
            <div className="text-center py-12 sm:py-20">
              <p className="text-lg sm:text-xl text-muted-foreground mb-4">No items found</p>
              <Button variant="outline" onClick={clearFilters} className="touch-manipulation">
                Clear all filters
              </Button>
            </div>
          ) : (
            Object.entries(groupedItems).map(([categoryName, items], categoryIndex) => (
              <motion.div
                key={categoryName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: categoryIndex * 0.1 }}
                className={cn(
                  "mb-12 sm:mb-16 md:mb-20",
                  categoryIndex !== 0 && "pt-12 sm:pt-16 md:pt-20 border-t border-border"
                )}
              >
                <div className="max-w-6xl mx-auto">
                  {/* Category Header */}
                  <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-foreground mb-2 sm:mb-4 px-2">
                      {categoryName}
                    </h2>
                  </div>

                  {/* Menu Items Grid/List */}
                  <div
                    className={cn(
                      viewMode === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
                        : "space-y-4 sm:space-y-6"
                    )}
                  >
                    <AnimatePresence mode="popLayout">
                      {items.map((item, index) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                          className={cn(
                            "bg-card border border-border p-4 sm:p-5 md:p-6 hover:border-primary transition-all duration-300 group touch-manipulation",
                            viewMode === "grid" && "hover:shadow-lg"
                          )}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                                <h3 className="text-lg sm:text-xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors break-words">
                                  {item.name}
                                </h3>
                                <Badge variant="secondary" className="text-xs shrink-0 w-fit">
                                  {item.category}
                                </Badge>
                              </div>
                              {item.description && (
                                <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm break-words">
                                  {item.description}
                                </p>
                              )}
                            </div>
                            <span className="text-primary font-semibold text-base sm:text-lg whitespace-nowrap shrink-0 self-start sm:self-auto">
                              {item.price}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
