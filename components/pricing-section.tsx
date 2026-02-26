'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Users, Baby, Gift } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionDecoration } from './section-decorations'

export function PricingSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('pricing')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])
  const pricingTiers = [
    {
      icon: Users,
      title: 'Adult',
      description: 'For guests 12 years and older',
      price: '$100',
      period: 'per person',
      features: ['All meals included', 'Full activities access', 'Transportation', '24/7 support'],
      highlight: false
    },
    {
      icon: Baby,
      title: 'Child',
      description: 'Ages 2-11 sharing a room with adults',
      price: '$50',
      period: 'per person',
      features: ['All meals (children\'s menu available)', 'Age-appropriate activities', 'Transportation', 'Supervision'],
      highlight: true
    },
    {
      icon: Gift,
      title: 'Infant',
      description: 'Under 2 years old',
      price: 'Free',
      period: 'No accommodation included',
      features: ['Shared room with adults', 'Food consumption not included', 'Special care coordination'],
      highlight: false
    }
  ]

  return (
    <section id="pricing" className="py-24 md:py-32 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      <SectionDecoration sectionId="pricing" variant="dark" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20">
          <p className="text-xs font-light tracking-widest uppercase text-muted-foreground/60 mb-4">Investment</p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Transparent Pricing</h2>
          <p className="text-base text-muted-foreground/80 font-light max-w-2xl leading-relaxed">
            All-inclusive rates for your 2-day escape. No hidden surprises, only exceptional value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {pricingTiers.map((tier, index) => {
            const Icon = tier.icon
            return (
              <Card
                key={index}
                className={`relative overflow-hidden transition-all duration-700 rounded-lg border ${
                  tier.highlight
                    ? 'bg-white/25 backdrop-blur-md border-white/40 ring-2 ring-accent/50 md:scale-105 shadow-soft-lg'
                    : 'bg-white/15 backdrop-blur-md border-white/25 hover:bg-white/25 hover:border-white/35 hover:shadow-soft-md shadow-soft'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
                }}
              >
                {tier.highlight && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-accent to-accent/80 text-white px-3 py-1 rounded-sm text-xs font-light tracking-widest uppercase">
                    Most Popular
                  </div>
                )}

                <div className="p-8 lg:p-8">
                  <h3 className="text-lg font-serif text-foreground mb-1">{tier.title}</h3>
                  <p className="text-xs text-muted-foreground/70 font-light mb-6">{tier.description}</p>

                  <div className="mb-8 pt-4 border-t border-border/40">
                    <span className="text-3xl font-serif text-foreground block mt-4">{tier.price}</span>
                    <p className="text-xs text-muted-foreground/70 font-light mt-2">{tier.period}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground/75 font-light text-xs">
                        <span className="w-3 h-3 border border-muted-foreground/30 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5">
                          <span className="w-1 h-1 bg-muted-foreground/50 rounded-full"></span>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`w-full rounded-lg font-light py-2.5 text-xs tracking-widest uppercase transition-all duration-300 transform ${
                      tier.highlight
                        ? 'bg-gradient-to-r from-accent/90 to-accent/70 hover:from-accent hover:to-accent/80 hover:shadow-xl text-white hover:scale-105 active:scale-95 border border-white/25 backdrop-blur-md'
                        : 'border border-foreground/25 text-foreground hover:bg-foreground/10 hover:shadow-md hover:scale-105 active:scale-95'
                    }`}
                  >
                    Reserve Now
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Important Info */}
        <div className="bg-white/20 backdrop-blur-md rounded-lg p-10 lg:p-12 border border-white/30 hover:bg-white/30 hover:border-white/40 transition-all duration-300 shadow-soft-md hover:shadow-soft-lg">
          <h3 className="text-lg font-serif text-foreground mb-8">Key Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-xs font-light text-muted-foreground/60 uppercase tracking-widest">Group Size</p>
              <p className="text-2xl font-serif text-foreground">40+ guests</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-light text-muted-foreground/60 uppercase tracking-widest">Duration</p>
              <p className="text-2xl font-serif text-foreground">2 Days &amp; 1 Night</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-light text-muted-foreground/60 uppercase tracking-widest">Availability</p>
              <p className="text-2xl font-serif text-foreground">Custom Dates</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
