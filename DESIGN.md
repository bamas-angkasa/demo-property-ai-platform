---
name: Obsidian Neon
colors:
  surface: '#0c1324'
  surface-dim: '#0c1324'
  surface-bright: '#33394c'
  surface-container-lowest: '#070d1f'
  surface-container-low: '#151b2d'
  surface-container: '#191f31'
  surface-container-high: '#23293c'
  surface-container-highest: '#2e3447'
  on-surface: '#dce1fb'
  on-surface-variant: '#bbc9cd'
  inverse-surface: '#dce1fb'
  inverse-on-surface: '#2a3043'
  outline: '#859397'
  outline-variant: '#3c494c'
  surface-tint: '#2fd9f4'
  primary: '#8aebff'
  on-primary: '#00363e'
  primary-container: '#22d3ee'
  on-primary-container: '#005763'
  inverse-primary: '#006877'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#ffd6a3'
  on-tertiary: '#462b00'
  tertiary-container: '#ffb13b'
  on-tertiary-container: '#6e4600'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#a2eeff'
  primary-fixed-dim: '#2fd9f4'
  on-primary-fixed: '#001f25'
  on-primary-fixed-variant: '#004e5a'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#ffddb5'
  tertiary-fixed-dim: '#ffb957'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#643f00'
  background: '#0c1324'
  on-background: '#dce1fb'
  surface-variant: '#2e3447'
typography:
  display:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  caption:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 80px
---

## Brand & Style

The design system is anchored in a futuristic, high-tech aesthetic that balances the depth of deep space with the precision of advanced computing. It is designed to evoke a sense of intelligence, serenity, and cutting-edge capability, specifically targeting developers, researchers, and AI-forward users.

The visual language combines **Minimalism** with **Glassmorphism**. By utilizing heavy negative space and translucent layers, the UI maintains a lightweight feel despite its dark foundation. Subtle glows and neon accents serve as functional "energy" signals, guiding the user toward primary actions and AI-driven insights. The overall atmosphere is sophisticated and premium, avoiding the visual clutter often associated with technical interfaces.

## Colors

The palette is built upon a foundation of **Deep Obsidian (#020617)**, providing an ultra-dark canvas that minimizes eye strain and allows accents to "pop" with liturgical clarity.

- **Primary (Neon Cyan):** Used exclusively for primary calls-to-action, AI interactions, and active states. It should be treated as a light source within the UI.
- **Secondary (Indigo):** A supporting hue for secondary highlights, data visualization, or interactive elements that require distinction from the primary AI path.
- **Surface & Borders:** The system utilizes **Slate-800 (#1e293b)** for hair-line borders and surface definitions. 
- **Contrast:** Text colors remain high-contrast (Slate-50 and Slate-200) to ensure absolute readability against the dark backdrop.

## Typography

This design system utilizes **Geist** as its primary typeface to leverage its technical, precise, and highly legible character. For specialized data, code snippets, or system labels, **JetBrains Mono** is employed to reinforce the futuristic, developer-centric aesthetic.

Key typographic principles:
- **Wide Tracking:** Body and label text utilize increased letter-spacing to enhance the "airy" feel of the minimalist layout.
- **Hierarchy through Weight:** High-contrast weights are used between headlines (Bold/Semi-bold) and body text (Regular) to ensure a clear information architecture.
- **Optical Sizing:** Display sizes are condensed slightly in tracking, while smaller captions receive generous breathing room.

## Layout & Spacing

The layout philosophy centers on **Fluidity and Negative Space**. By emphasizing large margins and gaps, the UI feels uncrowded and focused.

- **Grid:** A 12-column fluid grid system is used for desktop, transitioning to 4 columns for mobile.
- **Spacing Rhythm:** All spacing is derived from a base **8px unit**. Components should use `16px`, `24px`, or `32px` internal padding to maintain a spacious, premium feel.
- **Safe Zones:** Generous horizontal margins (64px on desktop) ensure that the content remains the central focus, surrounded by the "deep space" of the obsidian background.
- **Sectioning:** Vertical separation between major content blocks is aggressive (80px+) to allow the design to breathe.

## Elevation & Depth

Depth in this design system is achieved through **translucency** rather than traditional drop shadows.

- **Glassmorphism:** Surfaces use a semi-transparent background (e.g., `rgba(30, 41, 59, 0.5)`) combined with a `backdrop-filter: blur(12px)`.
- **Inner Glows:** Instead of external shadows, elevated elements feature a subtle 1px inner border (top and left) in a lighter slate to simulate a faint light source from above.
- **Neon Diffusion:** Primary active elements (like buttons or active AI cards) utilize a soft, colored outer glow (`box-shadow: 0 0 20px rgba(34, 211, 238, 0.2)`) to indicate vitality and importance.
- **Layering:** Background elements should remain flat, while interactive "floating" panels use the frosted glass effect.

## Shapes

The shape language is **Rounded**, balancing the technical precision of the typography with approachable, soft-edged containers.

- **Standard Radius:** 0.5rem (8px) for inputs, smaller buttons, and chips.
- **Large Radius:** 1rem (16px) for cards, modals, and main content containers to emphasize the "glass panel" aesthetic.
- **Hairline Strokes:** All shapes are defined by a consistent 1px border. Avoid thick borders; the definition should come from the contrast between the blurred glass and the deep background.

## Components

### Buttons
- **Primary:** Solid Cyan (#22d3ee) background with black text for maximum contrast. Includes a subtle cyan outer glow.
- **Secondary/Ghost:** Transparent background with a Slate-800 border. On hover, the border brightens to Cyan and the background gains a faint Cyan tint (10% opacity).

### Input Fields
- **Default:** Transparent background with a Slate-800 bottom border (minimalist style). 
- **Focus:** The bottom border transitions to Cyan, accompanied by a very faint cyan glow beneath the input line.

### Cards
- **Construction:** Frosted glass background, 1px Slate-800 border, and 16px border-radius.
- **AI-Enhanced:** These cards feature a thin Cyan gradient top-border to distinguish them from standard informational cards.

### Chips & Tags
- **Style:** Small, monochromatic (Slate-800) with JetBrains Mono text. For status indicators, use a small circular "LED" glow icon next to the text.

### Progress & Loading
- **AI Pulse:** Loading states should use a breathing/pulsing cyan glow effect rather than a traditional spinning wheel, simulating a "thinking" neural network.