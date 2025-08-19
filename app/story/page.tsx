"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Sparkles, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { useEffect } from "react"

export default function StoryPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Link
            href="/"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <div className="mb-8 floating-crystal">
            <Image
              src="/images/taking-stock-logo.png"
              alt="Taking Stock"
              width={120}
              height={120}
              className="mx-auto rounded-full shadow-xl glass-glow"
            />
          </div>

          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 crystal-text">Our Story</h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            The journey of Taking Stock - where healing meets purpose
          </p>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-strong p-8 md:p-12 mb-12">
            <CardContent>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                A Sacred Space for Your Healing Journey
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6">
                <p>
                  At Taking Stock, it's all about you—your story, your healing, your wholeness. We offer a safe and
                  sacred space where you can lay down the titles, remove the masks, and release the garment of shame.
                  Here, you're invited to come just as you are—unfiltered, unmasked, and unburdened—so you can be fully
                  seen by the One who created you.
                </p>

                <p className="text-lg font-medium text-foreground">This is where you meet your Healer.</p>

                <p>
                  Through our holistic and spirit-led programs, we gently guide you on a journey of restoration—body,
                  mind, soul, and spirit. We know that every journey is different, every story unique. But we believe in
                  one unchanging truth: there is one Healer, and His name is Jesus.
                </p>

                <p>
                  There is no pain too deep, no past too messy, and no circumstance too broken when surrendered at His
                  altar. Nothing is beyond redemption in His hands.
                </p>

                <p className="text-lg font-medium text-foreground">Come. Breathe. Heal. You are safe here.</p>
              </div>
            </CardContent>
          </Card>

          {/* Mission Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="glass text-center p-6 hover:glass-strong transition-all duration-300">
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4 pulse-glow" />
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">Sacred Healing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Creating safe spaces for spiritual and emotional healing through faith-centered experiences.
                </p>
              </CardContent>
            </Card>

            <Card className="glass text-center p-6 hover:glass-strong transition-all duration-300">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-secondary mx-auto mb-4 pulse-glow" />
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">Divine Sisterhood</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Building meaningful connections with women on similar journeys of faith and transformation.
                </p>
              </CardContent>
            </Card>

            <Card className="glass text-center p-6 hover:glass-strong transition-all duration-300">
              <CardContent className="pt-6">
                <Sparkles className="h-12 w-12 text-primary mx-auto mb-4 pulse-glow" />
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">Holistic Restoration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Embracing restoration of body, mind, soul, and spirit through Christ-centered practices.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <Card className="glass-strong p-8 text-center">
            <CardContent>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Ready to Begin Your Journey?</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Join our community of women committed to healing, growth, and transformation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#events">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 glass-button"
                  >
                    View Our Events
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="glass border-2 px-8 py-3 bg-transparent hover:bg-primary/10"
                  >
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
