'use client'

import { useEffect, useState } from 'react'

interface SectionDecorationProps {
  sectionId: string
  variant?: 'light' | 'dark' | 'accent'
}

export function SectionDecoration({ sectionId, variant = 'light' }: SectionDecorationProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    const element = document.getElementById(sectionId)
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [sectionId])

  const colorMap = {
    light: 'border-primary/30 bg-white/10',
    dark: 'border-primary/50 bg-white/20',
    accent: 'border-accent/40 bg-accent/10',
  }

  return (
    <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none">
      <div
        className={`absolute top-20 right-20 w-32 h-32 border-2 rounded-lg transition-all duration-1000 ${colorMap[variant]} ${
          isVisible ? 'opacity-40 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          animation: isVisible ? 'float-cube 6s ease-in-out infinite' : 'none',
        }}
      />

      <div
        className={`absolute bottom-32 left-10 w-24 h-24 rounded-full border-2 transition-all duration-1000 ${colorMap[variant]} ${
          isVisible ? 'opacity-35 scale-100' : 'opacity-0 scale-30'
        }`}
        style={{
          animation: isVisible ? 'float-sphere 8s ease-in-out infinite' : 'none',
        }}
      />

      <div
        className={`absolute top-1/2 right-10 w-16 h-16 border border-dashed transition-all duration-1000 ${colorMap[variant]} ${
          isVisible ? 'opacity-40 rotate-0' : 'opacity-0 -rotate-45'
        }`}
        style={{
          animation: isVisible ? 'float-square 7s ease-in-out infinite' : 'none',
        }}
      />

      <style jsx>{`
        @keyframes float-cube {
          0%, 100% { transform: translateY(0) rotateX(0deg) rotateY(0deg); }
          25% { transform: translateY(-30px) rotateX(45deg) rotateY(45deg); }
          50% { transform: translateY(30px) rotateX(90deg) rotateY(90deg); }
          75% { transform: translateY(-15px) rotateX(225deg) rotateY(225deg); }
        }
        @keyframes float-sphere {
          0%, 100% { transform: translateX(0) translateY(0) scale(1); }
          33% { transform: translateX(40px) translateY(-30px) scale(1.1); }
          66% { transform: translateX(-40px) translateY(30px) scale(0.9); }
        }
        @keyframes float-square {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-50px) rotate(180deg) scale(1.15); }
        }
      `}</style>
    </div>
  )
}
