'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Facilities', id: 'facilities' },
    { label: 'Package', id: 'package' },
    { label: 'Itinerary', id: 'itinerary' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-background/95 to-background/70 backdrop-blur-xl border-b border-white/15 shadow-soft-md">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="#" className="flex-shrink-0 flex items-center gap-2 sm:gap-3 group min-w-0">
            <Image
              src="/logo.png"
              alt="Los Caracas Shoreline"
              width={40}
              height={40}
              className="h-10 w-auto transition-transform duration-300 group-hover:scale-110 flex-shrink-0"
            />
            <div className="block truncate">
              <div className="text-xs sm:text-sm font-light text-foreground tracking-wide leading-tight">Los Caracas Shoreline</div>
              <div className="text-[10px] sm:text-xs font-light text-muted-foreground/60 tracking-widest hidden sm:block">Where the river runs to the reef</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-xs font-light text-muted-foreground hover:text-foreground transition-all duration-300 tracking-wide uppercase relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          {/* Desktop CTA Button and Theme Toggle */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => scrollToSection('contact')}
              className="px-7 py-2.5 bg-gradient-to-r from-accent/85 to-accent/65 backdrop-blur-md border border-white/25 text-white rounded-lg hover:from-accent hover:to-accent/80 hover:shadow-xl transition-all duration-300 font-light text-xs tracking-widest uppercase transform hover:scale-105 active:scale-95"
            >
              Reserve
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-sm text-foreground hover:bg-secondary/50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-white/20 bg-gradient-to-b from-background/90 to-background/75 backdrop-blur-md animate-fade-in">
            <div className="space-y-1 mt-4">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-2 rounded-sm text-xs font-light text-muted-foreground hover:text-foreground hover:bg-white/15 transition-all duration-300 tracking-wide uppercase"
                  style={{
                    animation: `fadeInDown 0.3s ease-out ${idx * 50}ms backwards`
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-4 px-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full px-6 py-3 bg-gradient-to-r from-accent/85 to-accent/65 backdrop-blur-md border border-white/25 text-white rounded-lg hover:from-accent hover:to-accent/80 hover:shadow-xl transition-all font-light text-xs tracking-widest uppercase transform hover:scale-105 active:scale-95"
              >
                Reserve
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
