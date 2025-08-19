"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { CheckoutModal } from "@/components/checkout-modal"
import { Navigation } from "@/components/navigation"

const products = [
  {
    id: "premium-water-bottle",
    name: "Premium Water Bottle",
 itemCode: "TS-001",
    price: 250,
    image: "/images/taking-stock-bottle.png",
    description: "Stay hydrated with style - Taking Stock branded",
  },
  {
    id: "girlies-bottle",
    name: "Girlies Bottle",
 itemCode: "TS-002",
    price: 250,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Left.png-FXkh1BgvIRQHbDtkHFpJqNNlLkdqmo.jpeg",
    description: "Healing journey companion with elegant branding",
  },
  {
    id: "signature-bottle",
    name: "Signature Bottle",
 itemCode: "TS-003",
    price: 250,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Right.png-SeCBaTVUPyKJVN8syY40KNoohVpSSv.jpeg",
    description: "Butterfly design collection - premium quality",
  },
  {
    id: "glass-tumbler",
    name: "Glass Tumbler",
 itemCode: "TS-004",
    price: 180,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Left%20%281%29.png-eq41g9HMhygeYgpRwSKfyHkUPW6aNQ.jpeg",
    description: "Eco-friendly with bamboo lid and straw",
  },
  {
    id: "signature-tumbler",
    name: "Signature Tumbler",
 itemCode: "TS-005",
    price: 180,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Right%20%281%29.png-M0JnZvNQBBh7pxWExN0Ng8682eIGUv.jpeg",
    description: "Perfect for daily mindfulness rituals",
  },
  {
    id: "glass-storage-jar",
    name: "Glass Storage Jar",
 itemCode: "TS-006",
    price: 220,
    image: "/images/girlies-glass-jar.png",
    description: "Bamboo lid with glass straws included",
  },
  {
    id: "ceramic-mug",
    name: "Ceramic Mug",
 itemCode: "TS-007",
    price: 95,
    image: "/images/girlies-mug.png",
    description: "Blush pink interior accent - perfect for tea",
  },
  {
    id: "comfort-hoodie",
    name: "Comfort Hoodie",
 itemCode: "TS-008",
    price: 450,
    image: "/images/girlies-hoodie.png",
    description: "Soft cotton blend with elegant logo design",
  },
  {
    id: "canvas-tote-bag",
    name: "Canvas Tote Bag",
 itemCode: "TS-009",
    price: 180,
    image: "/images/girlies-tote-bag.png",
    description: "Sustainable cotton with pink straps",
  },
  {
    id: "healing-journal",
    name: "Healing Journal",
 itemCode: "TS-010",
    price: 120,
    image: "/images/girlies-journal.png",
    description: "Spiral-bound for reflection and growth",
  },
]

export default function MerchandisePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const { addItem } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
 itemCode: product.itemCode,
    })
  }

  const handleCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <Navigation onCartClick={() => setIsCartOpen(true)} />

      {/* Header */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center mb-8">
            <Link
              href="/"
              className="flex items-center text-muted-foreground hover:text-primary transition-colors mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
          </div>

          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 crystal-text">
              Merchandise Catalogue
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Beautiful, meaningful items to carry the Taking Stock spirit with you on your healing journey
            </p>
          </div>
        </div>
      </section>

      {/* Merchandise Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card
                key={product.id}
                className="glass overflow-hidden hover:glass-strong transition-all duration-300 group"
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">R{product.price}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="glass-button bg-transparent"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Information */}
          <div className="mt-16">
            <Card className="glass-strong p-8 md:p-12 max-w-4xl mx-auto">
              <CardContent>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6 text-center">How to Order</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-foreground mb-4">Order Process</h3>
                    <ol className="space-y-2 text-muted-foreground">
                      <li>1. Select your items and click "Add to Cart"</li>
                      <li>2. Complete the order form with your details</li>
                      <li>3. Receive your invoice via email</li>
                      <li>4. Make payment via EFT</li>
                      <li>5. Send proof of payment via WhatsApp</li>
                    </ol>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-4">Payment Details</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p>
                        <strong>Bank:</strong> Nedbank
                      </p>
                      <p>
                        <strong>Account:</strong> At The Business Clinic Pty Ltd
                      </p>
                      <p>
                        <strong>Account No:</strong> 1288536437
                      </p>
                      <p>
                        <strong>Branch Code:</strong> 198765
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-8">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground glass-button mr-4"
                  >
                    Download Order Form
                  </Button>
                  <Button variant="outline" size="lg" className="glass border-2 bg-transparent hover:bg-primary/10">
                    Contact Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-strong mt-16 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Image
              src="/images/taking-stock-logo.png"
              alt="Taking Stock"
              width={60}
              height={60}
              className="mx-auto rounded-full mb-4"
            />
            <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Taking Stock</h3>
            <p className="text-muted-foreground">Measure to manage</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/events" className="text-foreground hover:text-primary transition-colors">
              Events
            </Link>
            <Link href="/story" className="text-foreground hover:text-primary transition-colors">
              Our Story
            </Link>
            <Link href="/merchandise" className="text-primary font-semibold">
              Catalogue
            </Link>
            <Link href="/testimonials" className="text-foreground hover:text-primary transition-colors">
              Stories
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          <div className="border-t border-border pt-8">
            <p className="text-muted-foreground">
              © 2025 Taking Stock. All rights reserved. Designed for healing, growth, and transformation.
            </p>
          </div>
        </div>
      </footer>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onCheckout={handleCheckout} />

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </div>
  )
}
