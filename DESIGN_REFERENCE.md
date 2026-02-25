# Los Caracas Shoreline - Design Reference Guide

## Color Palette

### Primary Colors
```
Background (Light):   oklch(0.99 0 0)        #FFFAF0 (Near white)
Foreground (Text):    oklch(0.2 0.02 220)    #0A1428 (Deep navy)
Accent (CTA):         oklch(0.48 0.12 180)   #00B4D8 (Vibrant teal)
```

### Secondary Colors
```
Secondary:            oklch(0.95 0.01 100)   #F0F8F5 (Soft mint)
Muted:                oklch(0.92 0.01 0)     #EDEDEE (Light gray)
Borders:              oklch(0.94 0.003 0)    #F0F0F0 (Very light gray)
```

### Semantic Tokens
```
--background:         oklch(0.99 0 0)
--foreground:         oklch(0.2 0.02 220)
--accent:             oklch(0.48 0.12 180)
--secondary:          oklch(0.95 0.01 100)
--muted-foreground:   oklch(0.5 0.03 220)
--border:             oklch(0.94 0.003 0)
```

### Dark Mode
```
Background:           oklch(0.12 0 0)        (Dark navy)
Foreground:           oklch(0.95 0.01 0)     (Off white)
Accent:               oklch(0.65 0.12 190)   (Bright cyan)
```

---

## Typography System

### Font Families
```
Sans-serif:  'Geist' (body text, UI)
Serif:       'Playfair Display' (headings, emphasis)
Monospace:   'Geist Mono' (code, technical)
```

### Font Scales

#### Desktop
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 56px (3.5rem) | 400 | 1.1 |
| H2 | 48px (3rem) | 400 | 1.15 |
| H3 | 32px (2rem) | 400 | 1.2 |
| H4 | 24px (1.5rem) | 400 | 1.3 |
| Body | 16px (1rem) | 300 | 1.6 |
| Small | 14px (0.875rem) | 300 | 1.5 |
| Tiny | 12px (0.75rem) | 300 | 1.4 |

#### Mobile
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 32px (2rem) | 400 | 1.1 |
| H2 | 28px (1.75rem) | 400 | 1.15 |
| H3 | 24px (1.5rem) | 400 | 1.2 |
| Body | 14px (0.875rem) | 300 | 1.6 |
| Small | 12px (0.75rem) | 300 | 1.5 |

### Font Weights
- Light: 300 (body text, secondary information)
- Regular: 400 (headings, standard text)
- Semibold: 600 (emphasis, buttons)

### Letter Spacing
- Headings: `-0.02em` (tight)
- Body: `0em` (normal)
- UI Labels: `0.05em` (uppercase, tracking-widest)

---

## Spacing System (Tailwind)

### Scale
```
4px  → 1   (0.25rem)
8px  → 2   (0.5rem)
12px → 3   (0.75rem)
16px → 4   (1rem)
24px → 6   (1.5rem)
32px → 8   (2rem)
48px → 12  (3rem)
64px → 16  (4rem)
96px → 24  (6rem)
128px → 32 (8rem)
```

### Padding Standards
- Compact: `p-4` (16px) - small cards, inputs
- Standard: `p-6` (24px) - normal cards, sections
- Spacious: `p-8` (32px) - large cards, forms
- Extra: `p-12` (48px) - hero sections

### Gap Standards
- Tight: `gap-2` (8px) - adjacent items
- Standard: `gap-4` (16px) - element spacing
- Comfortable: `gap-6` (24px) - section spacing
- Spacious: `gap-8` (32px) - large spacing
- Section: `gap-16` (64px) - major sections

### Margin Standards
- Between sections: `mb-20` (80px) - desktop
- Between subsections: `mb-12` (48px)
- Between elements: `mb-6` (24px)
- Tight spacing: `mb-4` (16px)

---

## Component Styles

### Buttons

#### Primary Button (CTA)
```css
Background:  gradient-to-r from-accent/85 to-accent/65
Border:      border-white/25
Text:        text-white, text-xs, tracking-widest, uppercase
Padding:     px-7 py-2.5
Border Radius: rounded-lg
Hover State: from-accent to-accent/80, shadow-xl, scale-105
Active State: scale-95
Transition:  duration-300
Backdrop:    backdrop-blur-md
```

#### Secondary Button (Outline)
```css
Background:  transparent
Border:      border-foreground/25
Text:        text-foreground, text-xs, tracking-widest
Padding:     px-7 py-2.5
Border Radius: rounded-lg
Hover State: bg-white/10, scale-105
Active State: scale-95
Transition:  duration-300
Backdrop:    backdrop-blur-sm
```

### Cards

#### Standard Card
```css
Background:   bg-white/10
Border:       border-white/10
Backdrop:     backdrop-blur-md
Border Radius: rounded-lg
Padding:      p-6 lg:p-8
Hover State:  bg-white/15, border-white/20, shadow-lg
Transition:   duration-300 ease-out
```

#### Elevated Card (Featured)
```css
Background:   bg-white/10
Border:       border-white/30
Backdrop:     backdrop-blur-md
Ring:         ring-2 ring-accent/50
Shadow:       shadow-lg
Padding:      p-8
Scale:        md:scale-105 (pricing featured tier)
```

### Form Inputs

#### Input Field
```css
Background:   bg-white/5
Border:       border-white/10
Backdrop:     backdrop-blur-sm
Text:         text-foreground
Placeholder:  text-muted-foreground/50
Border Radius: rounded-lg
Padding:      px-4 py-2
Focus State:  bg-white/10, border-white/20
Transition:   duration-300
```

#### Textarea
```css
Background:   bg-white/5
Border:       border-white/10
Backdrop:     backdrop-blur-sm
Min Height:   min-h-28 (112px)
Border Radius: rounded-lg
Focus State:  bg-white/10, border-white/20
Transition:   duration-300
```

### Navigation

#### Desktop Nav Item
```css
Text:         text-xs, font-light, text-muted-foreground
Hover State:  text-foreground
Underline:    h-0.5 bg-accent, width 0→100%
Transition:   duration-300
Position:     absolute bottom-0 left-0
```

#### Mobile Nav Item
```css
Text:         text-xs, font-light, text-muted-foreground
Padding:      px-4 py-2 rounded-sm
Hover State:  text-foreground, bg-white/5
Transition:   duration-300
Animation:    fadeInDown 0.3s ease-out (staggered)
```

---

## Animation Library

### Keyframes

#### fadeIn
```css
from {  opacity: 0; }
to {    opacity: 1; }
Duration: 600ms
```

#### fadeInUp
```css
from {  opacity: 0; transform: translateY(20px); }
to {    opacity: 1; transform: translateY(0); }
Duration: 700ms
```

#### slideInFromLeft
```css
from {  opacity: 0; transform: translateX(-40px); }
to {    opacity: 1; transform: translateX(0); }
Duration: 600ms
```

#### slideInFromRight
```css
from {  opacity: 0; transform: translateX(40px); }
to {    opacity: 1; transform: translateX(0); }
Duration: 600ms
```

#### scaleIn
```css
from {  opacity: 0; transform: scale(0.95); }
to {    opacity: 1; transform: scale(1); }
Duration: 500ms
```

#### fadeInDown
```css
from {  opacity: 0; transform: translateY(-10px); }
to {    opacity: 1; transform: translateY(0); }
Duration: 300ms (mobile menu)
```

### Transition Classes

#### Global Transitions
```css
.transition-all
  duration-300   (standard interactive elements)
  duration-500   (card hover states)
  duration-700   (scroll-triggered sections)
  duration-1000  (hero section animations)

Easing: ease-out (standard)
```

#### Transform Animations
```css
hover:scale-105    (buttons, cards)
active:scale-95    (button press feedback)
group-hover:scale-110 (images in cards)
```

#### Opacity Animations
```css
fade-in:    opacity-0 → opacity-100
fade-out:   opacity-100 → opacity-0
Delay:      varies by section (0ms to 300ms stagger)
```

---

## Responsive Breakpoints

### Tailwind Breakpoints
```
Default:     320px+  (mobile)
sm:          640px+  (large mobile)
md:          768px+  (tablet)
lg:          1024px+ (desktop)
xl:          1280px+ (large desktop)
```

### Key Responsive Classes
```
hidden md:block     (desktop only)
block md:hidden     (mobile only)
grid-cols-1 md:grid-cols-2 (1→2 columns)
px-4 sm:px-6 lg:px-8 (responsive padding)
text-xs sm:text-sm lg:text-lg (responsive text)
h-16 sm:h-20 (responsive height)
```

---

## Liquid Glass Effect

### Standard Glass
```css
bg-white/10
backdrop-blur-md
border border-white/10
transition-all duration-300
```

### Enhanced Glass (Hover)
```css
bg-white/15
border border-white/20
backdrop-blur-md
shadow-lg
transition-all duration-300
```

### Subtle Glass
```css
bg-white/5
backdrop-blur-sm
border border-white/10
transition-all duration-300
```

### Premium Glass (Featured)
```css
bg-white/10
border border-white/30
backdrop-blur-md
ring-2 ring-accent/50
shadow-lg
```

---

## Accessibility Standards

### Color Contrast
- Text on white: 4.5:1 (AA standard)
- Text on accent: 4.5:1 (AA standard)
- Text on gray: 4.5:1 (AA standard)

### Focus Indicators
- Outline: Visible with 2px offset
- Color: Accent color
- Keyboard: All interactive elements

### Interactive Elements
- Minimum size: 48px × 48px
- Gap between: 8px minimum
- Touch target: Comfortable spacing

### Typography
- Line height: 1.4–1.6 (readable)
- Font size: Min 14px (mobile), 16px (forms)
- Line length: Max 80 characters

---

## Design Tokens Summary

### Radius
```css
--radius: 0.5rem (8px)
rounded-sm: 4px (rarely used)
rounded-lg: 8px (standard)
rounded-xl: 12px (available)
```

### Shadow
```css
shadow-sm:  minimal depth
shadow-md:  medium depth
shadow-lg:  card interaction
shadow-xl:  hover states
```

### Duration
```
300ms:  standard interactions
500ms:  card transitions
700ms:  scroll animations
1000ms: hero load animations
```

---

## Implementation Checklist

When updating components:
- ✅ Use semantic color tokens (not hardcoded colors)
- ✅ Follow spacing scale (4px multiples)
- ✅ Apply rounded-lg consistently
- ✅ Include hover/active states
- ✅ Add 300ms transition
- ✅ Test on mobile & desktop
- ✅ Verify contrast ratios
- ✅ Check keyboard navigation
- ✅ Optimize image sizes
- ✅ Minimize repaints/reflows

---

**Design System Version**: 1.0
**Last Updated**: February 25, 2026
**Status**: Active & Maintained
