'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { SectionDecoration } from './section-decorations'

export function FacilitiesSection() {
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

    const element = document.getElementById('facilities')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])
  const facilities = [
    {
      title: 'Turquoise Pools',
      description: 'Multiple pools for all ages with sun loungers and tropical surroundings',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260223-WA0010-7kfFgO4BUC00jxHLBcswWXWWx7lSwI.jpg'
    },
    {
      title: 'Beachfront Access',
      description: 'Direct access to pristine beaches with crystal-clear Caribbean waters',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260223-WA0009-l6Qv4rfo18aFjqnGKEMcrMzdezoJJI.jpg'
    },
    {
      title: 'River Experiences',
      description: 'Swimming, mud therapy, and relaxation by the scenic river',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260223-WA0012-zJkTcm2CIJm30JHapqSOxJ9Xt7vfu9.jpg'
    },
    {
      title: 'Colonial Accommodations',
      description: 'Charming cabins with authentic colonial architecture and modern comfort',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260223-WA0008-2GO2BmFro9v1oT97cj1wnqNoX5DQqK.jpg'
    }
  ]

  return (
    <section id="facilities" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <SectionDecoration sectionId="facilities" variant="light" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20">
          <p className="text-xs font-light tracking-widest uppercase text-muted-foreground/60 mb-4">Amenities</p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Your Sanctuary Awaits</h2>
          <p className="text-base text-muted-foreground/80 max-w-xl font-light leading-relaxed">
            Experience world-class amenities designed for complete relaxation and unforgettable adventures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className={`group flex flex-col transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : '0ms'
              }}
            >
              <div className="relative h-80 w-full overflow-hidden rounded-lg mb-6 shadow-soft group-hover:shadow-soft-lg transition-all duration-500">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="bg-white/20 backdrop-blur-md border border-white/25 rounded-lg p-6 shadow-soft group-hover:bg-white/30 group-hover:border-white/40 group-hover:shadow-soft-md transition-all duration-500">
                <h3 className="text-xl font-serif text-foreground mb-3 group-hover:text-accent transition-colors duration-300">{facility.title}</h3>
                <p className="text-sm text-muted-foreground/75 font-light leading-relaxed">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
