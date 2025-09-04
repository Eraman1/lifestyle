"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, MessageCircle, Star, Truck, Shield, Clock } from "lucide-react"
import { WhatsAppBookingDialog, QuickWhatsAppBooking } from "@/components/whatsapp-booking"
import { WhatsAppFloatingButton } from "@/components/whatsapp-float"

// Sample men's garments data
const featuredProducts = [
  {
    id: 1,
    name: "Premium Cotton Shirt",
    price: 2499,
    originalPrice: 3499,
    image: "/premium-white-cotton-dress-shirt-on-hanger.jpg",
    category: "Shirts",
    rating: 4.8,
    reviews: 124,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Navy", "Black"],
  },
  {
    id: 2,
    name: "Slim Fit Chinos",
    price: 1899,
    originalPrice: 2499,
    image: "/navy-blue-slim-fit-chino-pants-folded.jpg",
    category: "Trousers",
    rating: 4.6,
    reviews: 89,
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Navy", "Khaki", "Black", "Olive"],
  },
  {
    id: 3,
    name: "Casual Polo Shirt",
    price: 1299,
    originalPrice: 1799,
    image: "/forest-green-polo-shirt-with-collar.jpg",
    category: "Polo",
    rating: 4.7,
    reviews: 156,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Forest Green", "Navy", "White", "Maroon"],
  },
  {
    id: 4,
    name: "Formal Blazer",
    price: 4999,
    originalPrice: 6999,
    image: "/charcoal-grey-formal-blazer-jacket.jpg",
    category: "Blazers",
    rating: 4.9,
    reviews: 67,
    sizes: ["38", "40", "42", "44", "46"],
    colors: ["Charcoal", "Navy", "Black"],
  },
  {
    id: 5,
    name: "Denim Jeans",
    price: 2299,
    originalPrice: 2999,
    image: "/dark-blue-denim-jeans-straight-fit.jpg",
    category: "Jeans",
    rating: 4.5,
    reviews: 203,
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Dark Blue", "Light Blue", "Black"],
  },
  {
    id: 6,
    name: "Casual T-Shirt",
    price: 899,
    originalPrice: 1299,
    image: "/burnt-orange-casual-t-shirt-crew-neck.jpg",
    category: "T-Shirts",
    rating: 4.4,
    reviews: 178,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Burnt Orange", "White", "Black", "Grey"],
  },
]

const categories = [
  { name: "Shirts", count: 45, image: "/collection-of-dress-shirts-hanging.jpg" },
  { name: "T-Shirts", count: 32, image: "/stack-of-colorful-t-shirts.jpg" },
  { name: "Trousers", count: 28, image: "/formal-trousers-and-chinos-collection.jpg" },
  { name: "Jeans", count: 24, image: "/various-denim-jeans-styles.jpg" },
  { name: "Blazers", count: 18, image: "/formal-blazers-and-jackets.jpg" },
  { name: "Polo", count: 22, image: "/polo-shirts-in-different-colors.jpg" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Lifestyle</h1>
                <p className="text-xs text-muted-foreground">Men's Fashion</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#products" className="text-foreground hover:text-primary transition-colors">
                Products
              </a>
              <a href="#categories" className="text-foreground hover:text-primary transition-colors">
                Categories
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </a>
            </nav>

            {/* CTA Button */}
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Us
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Elevate Your <span className="text-primary">Style</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Discover premium men's fashion that combines comfort, quality, and contemporary style. From casual wear to
              formal attire, find your perfect fit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Shop Collection
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Catalog
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Free Delivery</h3>
              <p className="text-muted-foreground">Free shipping on orders above ₹1999</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Quality Guarantee</h3>
              <p className="text-muted-foreground">Premium fabrics with 30-day return policy</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Quick Response</h3>
              <p className="text-muted-foreground">Instant WhatsApp support and booking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg">Explore our curated collection of men's fashion</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Card
                key={category.name}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-muted">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{category.name}</h3>
                  <p className="text-muted-foreground text-sm">{category.count} items</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Products</h2>
            <p className="text-muted-foreground text-lg">Handpicked styles for the modern gentleman</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                      {product.category}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-muted-foreground">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-3 text-balance">{product.name}</h3>

                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-bold text-foreground">₹{product.price}</span>
                    <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                  </div>

                  <div className="space-y-2">
                    <WhatsAppBookingDialog product={product}>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Book Now
                      </Button>
                    </WhatsAppBookingDialog>

                    <QuickWhatsAppBooking productName={product.name} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Upgrade Your Wardrobe?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Get personalized styling advice and exclusive offers directly on WhatsApp
          </p>
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            onClick={() => {
              const message = "Hi! I'd like to know more about your men's fashion collection."
              const phoneNumber = "918969575765"
              const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
              window.open(whatsappUrl, "_blank")
            }}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Start Shopping on WhatsApp
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Lifestyle</span>
              </div>
              <p className="text-muted-foreground">
                Premium men's fashion for the modern gentleman. Quality, style, and comfort in every piece.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#home" className="hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-primary transition-colors">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#categories" className="hover:text-primary transition-colors">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Categories</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Shirts
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    T-Shirts
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Trousers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blazers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>📱 +91 89695 75765</p>
                <p>📧 info@lifestyle.com</p>
                <p>📍 Chhoti Kalyani, Muzaffarpur, Bihar, India 842001</p>
                <Button
                  className="mt-4 bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => {
                    const whatsappUrl = "https://wa.me/918969575765"
                    window.open(whatsappUrl, "_blank")
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Lifestyle Men's Fashion. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <WhatsAppFloatingButton />
    </div>
  )
}
