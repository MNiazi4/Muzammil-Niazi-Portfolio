---
name: "Muzammil Niazi — Bold Red & Black"
description: "A confident, high-contrast dark-mode design system in bold crimson red and charcoal black for a freelance full-stack web developer portfolio built to convert startups, small businesses, and agencies."
---

## Overview

Muzammil Niazi's portfolio is a business-focused conversion engine designed for founders, small business owners, and agency leads who need reliable engineering without agency overhead. The aesthetic pairs a deep **Charcoal Black** canvas with bold **Crimson Red** primary actions, anchored by the custom "M" brand mark. Every section is structured to answer two questions immediately: *"What problem do you solve?"* and *"Why should I hire you?"*

## Colors

The palette uses a deep, non-pure-black charcoal ground (`#131315`) to prevent text halation, layered with stepped dark surface containers (`#1B1B1D`, `#201F21`, `#2A2A2C`). Bold crimson red (`primary-container` `#FF5447` and `primary` `#FFB4AA`) drives every primary call to action, making buttons the most visually prominent element in every viewport.

```yaml
colors:
  primary: "#FFB4AA"
  on-primary: "#690004"
  primary-container: "#FF5447"
  on-primary-container: "#400001"
  secondary: "#FFB4AA"
  on-secondary: "#660807"
  secondary-container: "#89241D"
  on-secondary-container: "#FF9F93"
  tertiary: "#FFB786"
  on-tertiary: "#502400"
  error: "#FFB4AB"
  on-error: "#690005"
  background: "#131315"
  on-background: "#E5E1E4"
  surface: "#131315"
  surface-dim: "#131315"
  surface-bright: "#39393B"
  surface-container-lowest: "#0E0E10"
  surface-container-low: "#1B1B1D"
  surface-container: "#201F21"
  surface-container-high: "#2A2A2C"
  surface-container-highest: "#353437"
  on-surface: "#E5E1E4"
  surface-variant: "#5C403C"
  on-surface-variant: "#E6BDB8"
  outline: "#AC8883"
  outline-variant: "#5C403C"
  inverse-surface: "#E5E1E4"
  inverse-on-surface: "#303032"
```

## Typography

A three-family technical pairing balances authority with high scanability: **Outfit** gives headlines geometric confidence, **Hanken Grotesk** keeps body copy and service descriptions crisp at any size, and **Reddit Mono** grounds tech stack tags, step numbers, and outcome metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Outfit"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Hanken Grotesk"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Hanken Grotesk"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Reddit Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, 1280px) with generous vertical section breathing room (`64px`–`96px`). Mobile layouts collapse cleanly to a **Fluid Single-Column Grid** with `20px` horizontal page padding and a persistent sticky top bar. All internal component spacing adheres to a strict `4px`/`8px` grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Flat Surface Stepping** and **Crisp 1px Borders** (`outline-variant` `#424754`) rather than heavy drop shadows. Interactive cards step up from `surface` (`#111318`) to `surface-container-low` (`#1A1B21`), brightening to `surface-container` (`#1E2025`) on hover. Avoid glassmorphism blur or neon glow blobs; let clean borders and typographic contrast carry hierarchy.

## Shapes

A crisp, technical radius system keeps the interface sharp and trustworthy. Primary and secondary buttons use `6px` (`rounded-sm`), while service cards, project showcases, and form containers use `8px` (`rounded`). Status pills and availability indicators use `9999px` (`rounded-full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and purposeful. Button hover states and border highlights respond within `120ms` (`ease-out`), while card hover lifts (`-2px` translateY) use `180ms`. Honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, confident, outcome-first. Focus on what the client gets (faster load times, higher conversions, clean handoff) rather than vague buzzwords. Never use "Reimagine", "Seamlessly", or "Elevate".
- **Capitalisation:** Sentence case for headlines and body copy; Title Case for primary CTA buttons ("Get a Free Quote", "Hire Me", "View My Work").
- **Action labels:** Every button states a clear next step ("Get a Free Quote", "Get Started", "Live Demo", "Case Study", "Send Project Inquiry").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
