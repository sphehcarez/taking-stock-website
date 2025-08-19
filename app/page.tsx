"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin, Users, Heart, Sparkles, ArrowRight, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { useEffect } from "react"

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="mb-8 floating-crystal">
              <Image
                src="/images/taking-stock-logo.png"
                alt="Taking Stock"
                width={120}
                height={120}
                className="mx-auto rounded-full shadow-xl glass-glow"
              />
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 crystal-text">
              Taking Stock
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-4xl mx-auto leading-relaxed">
              A Sacred Space for Your Healing Journey
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
              At Taking Stock, it's all about you—your story, your healing, your wholeness. We offer a safe and sacred
              space where you can lay down the titles, remove the masks, and release the garment of shame. Here, you're
              invited to come just as you are—unfiltered, unmasked, and unburdened—so you can be fully seen by the One
              who created you.
            </p>
            <div className="glass-subtle p-6 rounded-2xl max-w-3xl mx-auto mb-8">
              <p className="text-lg font-medium text-foreground mb-2">This is where you meet your Healer.</p>
              <p className="text-muted-foreground">
                There is no pain too deep, no past too messy, and no circumstance too broken when surrendered at His
                altar. Nothing is beyond redemption in His hands.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg glass-button"
              >
                Come. Breathe. Heal.
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="glass border-2 px-8 py-3 text-lg bg-transparent hover:bg-primary/10"
              >
                Our Journey
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Events Timeline */}
      <section id="events" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Our Events Timeline</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Journey through our transformative retreat experiences - from our very first gathering to the upcoming
              healing event
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-px"></div>

            {/* Timeline Events */}
            <div className="space-y-12">
              {/* Event 1 - Taking Stock */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-2 md:-translate-x-2 z-10 pulse-glow"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full mr-3">
                          2019
                        </span>
                        <Heart className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        Taking Stock: Where You Are vs Where You Are Going
                      </h3>
                      <p className="text-secondary font-medium text-sm mb-3">
                        "Leaning in and asking: Am I ready for what God has for me?"
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Our inaugural retreat - a divine checkpoint for women ready to align with their purpose.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Event 2 - Becoming */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-secondary rounded-full transform -translate-x-2 md:-translate-x-2 z-10 pulse-glow"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pl-8 md:ml-auto">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm font-medium rounded-full mr-3">
                          2020
                        </span>
                        <Sparkles className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        Becoming: The Best Version of Yourself
                      </h3>
                      <p className="text-secondary font-medium text-sm mb-3">
                        "Becoming who heaven has always known you to be."
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        A celebration of growth, peeling back layers to rediscover inner power and purpose.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Event 3 - Beauty in Brokenness */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-2 md:-translate-x-2 z-10 pulse-glow"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full mr-3">
                          2021
                        </span>
                        <Heart className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">Beauty in My Brokenness</h3>
                      <p className="text-secondary font-medium text-sm mb-3">
                        "Some things are clearer in black and white — but God brings the colour."
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Embracing our stories and finding beauty in our broken places through God's grace.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Event 4 - Come and See */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-secondary rounded-full transform -translate-x-2 md:-translate-x-2 z-10 pulse-glow"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pl-8 md:ml-auto">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm font-medium rounded-full mr-3">
                          2022
                        </span>
                        <Users className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        Come and See: How God Sees You
                      </h3>
                      <p className="text-secondary font-medium text-sm mb-3">
                        "No more seeing through shame. Come and see through God's eyes."
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        A virtual experience exchanging distorted self-images for divine identity.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Event 5 - Date with Self */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-2 md:-translate-x-2 z-10 pulse-glow"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full mr-3">
                          2023
                        </span>
                        <Sparkles className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">Date with Self: You Matter</h3>
                      <p className="text-secondary font-medium text-sm mb-3">
                        "It's time to rest, refill, and remember—you matter."
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        A personal appointment with self - retreating from noise to tend to the soul.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Event 6 - Mending */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-secondary rounded-full transform -translate-x-2 md:-translate-x-2 z-10 pulse-glow"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pl-8 md:ml-auto">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm font-medium rounded-full mr-3">
                          2024
                        </span>
                        <Heart className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        Mending: Wounded But Not Broken
                      </h3>
                      <p className="text-secondary font-medium text-sm mb-3">
                        "Yes, you've been wounded—but you are not broken."
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        An altar for healing - facing wounds with honesty, surrounded by love.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Event 7 - On The Mend (Upcoming) */}
              <div className="relative flex items-center md:justify-center">
                <div className="absolute left-8 md:left-1/2 w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full transform -translate-x-3 md:-translate-x-3 z-10 animate-pulse shadow-lg"></div>
                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <Card className="glass-strong hover:shadow-2xl transition-all duration-500 border-2 border-primary/30">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium rounded-full mr-3">
                          2025
                        </span>
                        <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full">
                          Upcoming
                        </span>
                      </div>
                      <div className="mb-4">
                        <Image
                          src="/images/girlies-logo.png"
                          alt="Girlies on the Mend"
                          width={120}
                          height={60}
                          className="floating-crystal"
                        />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-foreground mb-2">On The Mend</h3>
                      <p className="text-secondary font-medium mb-3">"Honouring the journey of healing."</p>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        Not about perfection—it's about process. Learning to live again, love again, and trust again.
                      </p>

                      <div className="space-y-2 mb-6">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-secondary" />
                          <span className="text-sm text-foreground font-medium">31 Oct - 2 Nov 2025</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-secondary" />
                          <span className="text-sm text-foreground">Midlands, SA</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-secondary" />
                          <span className="text-sm text-foreground">R3,000 • R1,000 deposit</span>
                        </div>
                      </div>

                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glass-button">
                        Reserve Your Space
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <div className="glass-subtle p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Your Journey Continues</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Each retreat marks a milestone in our collective healing journey. Whether you're joining us for the
                first time or continuing the work, there's always room for growth.
              </p>
              <p className="text-lg font-medium text-foreground">
                You are not alone. You are not too late. You are on the mend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">About Taking Stock</h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Through our holistic and spirit-led programs, we gently guide you on a journey of restoration—body, mind,
              soul, and spirit. We know that every journey is different, every story unique. But we believe in one
              unchanging truth: there is one Healer, and His name is Jesus.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass text-center p-8 hover:glass-strong transition-all duration-300">
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4 pulse-glow" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Sacred Healing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Create safe and sacred spaces for spiritual and emotional healing through guided experiences rooted in
                  faith and community support.
                </p>
              </CardContent>
            </Card>

            <Card className="glass text-center p-8 hover:glass-strong transition-all duration-300">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-secondary mx-auto mb-4 pulse-glow" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Divine Sisterhood</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Build meaningful connections with like-minded women on similar journeys of faith, growth, and
                  spiritual transformation.
                </p>
              </CardContent>
            </Card>

            <Card className="glass text-center p-8 hover:glass-strong transition-all duration-300">
              <CardContent className="pt-6">
                <Sparkles className="h-12 w-12 text-primary mx-auto mb-4 pulse-glow" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Holistic Restoration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Embrace restoration of body, mind, soul, and spirit through practices designed to nurture your whole
                  being in Christ.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Sisterhood Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from the incredible women who have joined our healing journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass p-6 hover:glass-strong transition-all duration-300 testimonial-glow">
              <CardContent className="pt-0">
                <div className="flex items-center mb-4">
                  <div className="flex text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic leading-relaxed">
                  "Taking Stock gave me the space I needed to reconnect with myself. The sisterhood I found there
                  continues to support me every day."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary font-bold">S</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Sarah M.</p>
                    <p className="text-sm text-muted-foreground">Retreat Participant</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass p-6 hover:glass-strong transition-all duration-300 testimonial-glow">
              <CardContent className="pt-0">
                <div className="flex items-center mb-4">
                  <div className="flex text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic leading-relaxed">
                  "The healing I experienced at Girlies on the Mend was profound. I left feeling renewed and empowered."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary font-bold">M</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Michelle K.</p>
                    <p className="text-sm text-muted-foreground">Retreat Participant</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass p-6 hover:glass-strong transition-all duration-300 testimonial-glow">
              <CardContent className="pt-0">
                <div className="flex items-center mb-4">
                  <div className="flex text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic leading-relaxed">
                  "A transformative experience that reminded me of my strength and the power of authentic connections."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary font-bold">L</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Lisa R.</p>
                    <p className="text-sm text-muted-foreground">Retreat Participant</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Stay Connected</h2>
            <p className="text-lg text-muted-foreground">
              Ready to begin your healing journey? We'd love to hear from you.
            </p>
          </div>

          <Card className="glass-strong p-8 md:p-12">
            <CardContent>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 glass border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 glass border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 glass border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                    placeholder="Tell us about your healing journey..."
                  />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glass-button">
                  Send Message
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-border text-center">
                <p className="text-muted-foreground mb-4">Or reach out directly:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" className="glass bg-transparent">
                    WhatsApp
                  </Button>
                  <Button variant="outline" className="glass bg-transparent">
                    Email Us
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="glass-strong p-12">
            <CardContent>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Ready to Begin Your Journey?</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Join our community of women committed to healing, growth, and transformation. Discover upcoming events
                and take the first step toward your renewal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 glass-button"
                >
                  View All Events
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="glass border-2 px-8 py-3 bg-transparent hover:bg-primary/10"
                >
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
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
            <Link href="/merchandise" className="text-foreground hover:text-primary transition-colors">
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
    </div>
  )
}
