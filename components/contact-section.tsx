'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin } from 'lucide-react'
import { useState, useEffect } from 'react'
import { SectionDecoration } from './section-decorations'

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    groupSize: '',
    message: ''
  })
  const [isVisible, setIsVisible] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('contact')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitSuccess(true)
    setTimeout(() => {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        groupSize: '',
        message: ''
      })
      setSubmitSuccess(false)
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-br from-secondary/30 to-background relative overflow-hidden">
      <SectionDecoration sectionId="contact" variant="accent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left side - Info */}
          <div className={`space-y-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div>
              <p className="text-xs font-light tracking-widest uppercase text-muted-foreground/60 mb-4">Contact</p>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Ready to Reserve?</h2>
              <p className="text-base text-muted-foreground/80 leading-relaxed font-light">
                Contact our team today to book your group's unforgettable escape to Los Caracas Shoreline. We'll handle all the details.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-serif text-foreground mb-1">Email</h3>
                  <a href="mailto:info@loscaracasshoreline.com" className="text-sm text-muted-foreground/70 hover:text-accent transition-colors font-light">
                    info@loscaracasshoreline.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-serif text-foreground mb-1">Phone</h3>
                  <a href="tel:+573001234567" className="text-sm text-muted-foreground/70 hover:text-accent transition-colors font-light">
                    +57 (300) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-serif text-foreground mb-1">Location</h3>
                  <p className="text-sm text-muted-foreground/70 font-light">
                    Los Caracas Shoreline<br />
                    Central Coast
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-lg p-6 border border-white/25 hover:bg-white/25 hover:border-white/35 transition-all duration-300 shadow-soft hover:shadow-soft-md">
              <p className="text-muted-foreground/80 text-sm font-light">
                <span className="font-serif text-accent">Tip:</span> Groups typically book 2-3 months in advance for optimal date selection.
              </p>
            </div>
          </div>

          {/* Right side - Form */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <Card className="bg-white/20 backdrop-blur-md border-white/30 p-8 rounded-lg hover:bg-white/30 hover:border-white/40 transition-all duration-300 shadow-soft-md hover:shadow-soft-lg">
              {submitSuccess && (
                <div className="mb-4 p-4 bg-accent/20 border border-accent/30 rounded-lg animate-fade-in">
                  <p className="text-sm text-accent font-light">Thank you! We will contact you soon.</p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-xs font-light text-muted-foreground/70 mb-2 tracking-wide uppercase">
                      First Name
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="bg-white/5 backdrop-blur-sm border-white/10 text-foreground placeholder:text-muted-foreground/50 rounded-lg focus:bg-white/10 focus:border-white/20 transition-all duration-300"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs font-light text-muted-foreground/70 mb-2 tracking-wide uppercase">
                      Last Name
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="bg-white/5 backdrop-blur-sm border-white/10 text-foreground placeholder:text-muted-foreground/50 rounded-lg focus:bg-white/10 focus:border-white/20 transition-all duration-300"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-light text-muted-foreground/70 mb-2 tracking-wide uppercase">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-white/5 backdrop-blur-sm border-white/10 text-foreground placeholder:text-muted-foreground/50 rounded-lg focus:bg-white/10 focus:border-white/20 transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-light text-muted-foreground/70 mb-2 tracking-wide uppercase">
                      Phone
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-white/5 backdrop-blur-sm border-white/10 text-foreground placeholder:text-muted-foreground/50 rounded-lg focus:bg-white/10 focus:border-white/20 transition-all duration-300"
                      placeholder="+57 ..."
                    />
                  </div>
                  <div>
                    <label htmlFor="groupSize" className="block text-xs font-light text-muted-foreground/70 mb-2 tracking-wide uppercase">
                      Group Size
                    </label>
                    <Input
                      id="groupSize"
                      name="groupSize"
                      value={formData.groupSize}
                      onChange={handleChange}
                      className="bg-white/5 backdrop-blur-sm border-white/10 text-foreground placeholder:text-muted-foreground/50 rounded-lg focus:bg-white/10 focus:border-white/20 transition-all duration-300"
                      placeholder="40+"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-light text-muted-foreground/70 mb-2 tracking-wide uppercase">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="bg-white/5 backdrop-blur-sm border-white/10 text-foreground placeholder:text-muted-foreground/50 min-h-28 rounded-lg focus:bg-white/10 focus:border-white/20 transition-all duration-300"
                    placeholder="Tell us about your group and any special requests..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent/90 to-accent/70 hover:from-accent hover:to-accent/80 hover:shadow-xl text-white font-light py-2.5 rounded-lg mt-6 text-xs tracking-widest uppercase backdrop-blur-md border border-white/25 transform hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  Send Inquiry
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
