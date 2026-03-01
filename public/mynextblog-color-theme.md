# MyNextBlog — Colour Theme Reference
## Complete Design System · Landing Page + Dashboard

---

## Overview

MyNextBlog uses a **warm editorial palette** built around near-black ink tones, a cream-white base, a single bold red accent, and two supporting colours — teal for success/positive states and gold for warnings. The system is intentionally minimal: one accent, two semantic colours, and a layered greyscale-warm neutral stack.

| Role | Colour | Hex |
|---|---|---|
| Primary Text | Ink | `#0A0D14` |
| Primary Accent | Red | `#E8321A` |
| Page Background | Warm White | `#FDFCFA` |
| Success / Positive | Teal | `#0E6E6A` |
| Warning | Gold | `#C8921A` |

---

## Colour Tokens — Full Reference

### Ink Scale (Text & Foreground)

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--ink` | `#0A0D14` | `10, 13, 20` | Primary body text, headings, nav |
| `--ink-soft` | `#3A3F50` | `58, 63, 80` | Secondary text, card descriptions, labels |
| `--ink-muted` | `#7A8099` | `122, 128, 153` | Captions, metadata, timestamps, placeholders |
| `--ink-faint` | `#B0B6C8` | `176, 182, 200` | Disabled text, placeholder inputs *(dashboard only)* |

**Usage notes:**
- `--ink` is near-black with a very slight cool-blue undertone — it reads as black but avoids the harshness of pure `#000000`
- `--ink-soft` is used for card body copy, descriptive text beneath headings, and nav links in their default (non-hover) state
- `--ink-muted` handles all supporting metadata: post dates, word counts, credit timestamps, section labels in monospace
- `--ink-faint` only appears in the dashboard for input placeholders and the faintest disabled UI states

---

### Surface Scale (Backgrounds)

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--white` | `#FDFCFA` | `253, 252, 250` | Primary page background (landing) |
| `--surface` | `#F5F4F0` | `245, 244, 240` | Section alternating background, nav sticky background |
| `--surface-2` | `#EEECE7` | `238, 236, 231` | Hover states, form input backgrounds, filter bars |
| `--surface-3` | `#E6E3DC` | `230, 227, 220` | Deepest neutral — pressed states, active inputs *(dashboard only)* |
| `--bg` | `#F5F4F0` | `245, 244, 240` | Dashboard page background (behind panels) |
| `--white` (pure) | `#FFFFFF` | `255, 255, 255` | Card surfaces in dashboard, modal backgrounds |

**Usage notes:**
- The landing page uses `--white` (`#FDFCFA`) as its outermost background — the warm off-white tint softens the page against monitor brightness
- Alternating sections (`section--alt`) use `--surface` (`#F5F4F0`) to create rhythm without hard borders
- The dashboard inverts this: the outer `--bg` is the warm grey, and card panels sit on pure `--white` (`#FFFFFF`) — the opposite of the landing page hierarchy
- `--surface-2` is the go-to for any interactive element in its resting state: form inputs, filter tabs, secondary buttons

---

### Primary Accent — Red

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--red` | `#E8321A` | `232, 50, 26` | Primary CTA buttons, active accents, brand highlight |
| `--red-light` | `#FFF0ED` | `255, 240, 237` | Button hover backgrounds, tag backgrounds, chip fills |
| `--red-dim` | `rgba(232,50,26,0.12)` | — | Subtle tinted backgrounds (generating row, status badges) |

**Derived values used in code:**

| Value | Hex | Context |
|---|---|---|
| Button hover (darker red) | `#D42A12` | `btn-primary:hover`, `btn-pricing--primary:hover` |
| Logo mark background | `#E8321A` | Sidebar logo mark square |
| User avatar gradient start | `#E8321A` | Dashboard user avatar |
| User avatar gradient end | `#C01A06` | Dashboard user avatar |
| Tag border (red tag) | `#F5C4BB` | `.tag--red` border colour |
| Generating bar gradient | `rgba(232,50,26,→ #F04020)` | Active generation progress bar |

**Button shadow values:**

| State | Shadow |
|---|---|
| Resting | `0 1px 2px rgba(232,50,26,0.2), 0 4px 16px rgba(232,50,26,0.18)` |
| Hover | `0 1px 2px rgba(232,50,26,0.3), 0 8px 24px rgba(232,50,26,0.22)` |
| Small button resting | `0 1px 3px rgba(232,50,26,0.2), 0 4px 12px rgba(232,50,26,0.14)` |
| Small button hover | `0 1px 3px rgba(232,50,26,0.3), 0 6px 16px rgba(232,50,26,0.2)` |

---

### Success Colour — Teal

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--teal` | `#0E6E6A` | `14, 110, 106` | Published status, SEO score, check marks, positive states |
| `--teal-light` | `#E8F5F4` | `232, 245, 244` | Teal tinted backgrounds (success states) |
| `--teal-dim` | `rgba(14,110,106,0.12)` | — | Status badge backgrounds (dashboard) |

**Derived values:**

| Value | Hex | Context |
|---|---|---|
| Credit bar gradient start | `#0E6E6A` | Sidebar + stat card credit progress bars |
| Credit bar gradient end | `#14A89F` | Same bars |
| Check mark colour | `#0E6E6A` (via `--teal`) | Comparison table, pricing feature lists |
| Workspace avatar (Gabriel's Blog) | `linear-gradient(135deg, #0E6E6A, #0A4F4D)` | Dashboard sidebar |
| Active workspace row | `rgba(14,110,106,0.04)` | Current workspace highlight |
| "Active" tag text | `#0E6E6A` (via `--teal`) | Current workspace label |
| Credit transaction highlight | border `#BDE0DE`, bg `--teal-light` | Last row of credit reference table |

---

### Warning Colour — Gold

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--gold` | `#C8921A` | `200, 146, 26` | Warning states, draft status badges, testimonial stars |
| `--gold-light` | `#FFF8EC` | `255, 248, 236` | Gold tinted backgrounds |
| `--gold-dim` | `rgba(200,146,26,0.12)` | — | Draft status badge background |

**Derived values:**

| Value | Hex | Context |
|---|---|---|
| Credit bar warn gradient | `linear-gradient(90deg, #C8921A, #E0A820)` | Stat card credit bar at warning level |
| Testimonial stars | `#C8921A` (via `--gold`) | ★★★★★ rating display |
| Draft status text | `#C8921A` (via `--gold`) | Post list draft badge |
| Tag border (gold tag) | `#F0DFB0` | `.tag--gold` border |

---

### Danger / Critical — Red (Low Credit State)

Only used in dashboard JavaScript for the critical-low credit warning:

| Context | Value |
|---|---|
| Credit preview text when balance critical | `#E8321A` (same as primary red) |
| Credit bar at 0% | `linear-gradient(90deg, var(--red), #F04020)` |
| `.stat-bar-fill.danger` | Same gradient |

---

### Border Scale

| Token | Hex | RGB | Usage |
|---|---|---|---|
| `--border` | `#DDD9D1` (landing) / `#E0DDD6` (dashboard) | `221,217,209` / `224,221,214` | Default borders — cards, tables, dividers |
| `--border-dk` | `#B8B2A8` (landing) / `#C8C3BA` (dashboard) | `184,178,168` / `200,195,186` | Hover borders, active input borders, pipeline arrow |

**Note:** The dashboard uses slightly warmer border values than the landing page — the difference is subtle (within 10 points per channel) and not perceptible at normal viewing distance. If unifying across a codebase, use the dashboard values (`#E0DDD6` / `#C8C3BA`) as the canonical set.

---

### Sidebar Tokens (Dashboard Only)

| Token | Value | Usage |
|---|---|---|
| `--sidebar-bg` | `#0F1219` | Main sidebar background |
| `--sidebar-2` | `#181D28` | Workspace switcher, credit widget, raised elements |
| `--sidebar-border` | `rgba(255,255,255,0.07)` | All dividers within sidebar |
| `--sidebar-text` | `rgba(255,255,255,0.55)` | Non-active nav links, metadata |
| `--sidebar-active` | `rgba(255,255,255,0.95)` | Active nav item text, logo, user name |

**Sidebar-specific derived values:**

| Element | Value |
|---|---|
| Nav item hover background | `rgba(255,255,255,0.06)` |
| Nav item active background | `rgba(255,255,255,0.08)` |
| Nav icon default opacity | `0.6` |
| Nav group label | `rgba(255,255,255,0.25)` |
| Workspace name text | `rgba(255,255,255,0.95)` (via `--sidebar-active`) |
| Workspace chevron | `rgba(255,255,255,0.55)` (via `--sidebar-text`) |
| Top-up button (resting) | `background: rgba(232,50,26,0.15)`, `color: #FF7A6A` |
| Top-up button (hover) | `background: rgba(232,50,26,0.25)` |
| User plan text | `rgba(255,255,255,0.55)` |

---

## Typography

### Font Stack

| Role | Family | Weights Used | Variable |
|---|---|---|---|
| Display / Headings | Syne | 400, 600, 700, 800 | `--font-display` |
| Body / UI | DM Sans | 300, 400, 500 | `--font-body` |
| Monospace / Labels | DM Mono | 400, 500 | `--font-mono` |

All three loaded from Google Fonts:
```
https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=DM+Mono:wght@400;500&display=swap
```

---

### Type Scale — Landing Page

| Element | Family | Weight | Size | Letter Spacing | Colour |
|---|---|---|---|---|---|
| H1 Hero | Syne | 800 | `clamp(40px, 6vw, 68px)` | `-0.03em` | `--ink` |
| H2 Section heading | Syne | 700 | `clamp(28px, 3.5vw, 42px)` | `-0.025em` | `--ink` |
| Section label (mono) | DM Mono | 500 | `11px` | `0.1em` uppercase | `--ink-muted` |
| H3 Subsection | Syne | 700 | `22px` | `-0.01em` | `--red` |
| H4 Card heading | Syne | 700 | `15–18px` | `-0.01em` | `--ink` |
| Body paragraph | DM Sans | 300 | `17–18px` | normal | `--ink-soft` |
| Body small | DM Sans | 300 | `14–15px` | normal | `--ink-soft` |
| Caption / meta | DM Sans | 300 | `12–13px` | normal | `--ink-muted` |
| Nav link | DM Sans | 400 | `14px` | normal | `--ink-soft` |
| CTA button | DM Sans | 500 | `15–16px` | normal | `white` |
| Tag / badge | DM Mono | 500 | `11px` | `0.08em` uppercase | varies |
| Pipeline step label | DM Sans | 500 | `13px` | normal | `--ink` |
| Step number | Syne | 800 | `13px` | `0.05em` | `--red` |
| Hero sub | DM Sans | 300 | `18px` | normal | `--ink-soft` |
| Footer copy | DM Sans | 300 | `13px` | normal | `--ink-muted` |
| Price amount | Syne | 800 | `44px` | `-0.04em` | `--ink` |
| Price currency | DM Sans | 600 | `20px` | normal | `--ink-soft` |

---

### Type Scale — Dashboard

| Element | Family | Weight | Size | Letter Spacing | Colour |
|---|---|---|---|---|---|
| Sidebar logo | Syne | 800 | `15px` | `-0.02em` | `--sidebar-active` |
| Sidebar logo mark | Syne | 800 | `14px` | normal | `white` |
| Nav item | DM Sans | 400 | `13px` | normal | `--sidebar-text` |
| Nav item active | DM Sans | 500 | `13px` | normal | `--sidebar-active` |
| Nav group label | DM Mono | 500 | `9px` | `0.1em` uppercase | `rgba(255,255,255,0.25)` |
| Nav badge | DM Mono | 500 | `10px` | normal | varies |
| Workspace name | DM Sans | 500 | `13px` | normal | `--sidebar-active` |
| Credit count (sidebar) | Syne | 700 | `18px` | normal | `--sidebar-active` |
| Credit label (sidebar) | DM Mono | 500 | `10px` | `0.08em` uppercase | `rgba(255,255,255,0.3)` |
| Topbar title | Syne | 700 | `16px` | `-0.02em` | `--ink` |
| Stat value | Syne | 800 | `28px` | `-0.04em` | `--ink` |
| Stat label | DM Mono | 500 | `10px` | `0.08em` uppercase | varies |
| Stat sub | DM Sans | 300 | `12px` | normal | `--ink-muted` |
| Panel title | Syne | 700 | `14px` | `-0.01em` | `--ink` |
| Panel meta | DM Mono | — | `10px` | `0.05em` | `--ink-muted` |
| Post title | DM Sans | 500 | `13px` | `-0.01em` | `--ink` |
| Post meta | DM Sans | 300 | `11px` | normal | `--ink-muted` |
| Post lang tag | DM Mono | — | `10px` | normal | `--ink-muted` |
| Post SEO score | DM Mono | 500 | `10px` | normal | `--teal` |
| Form label | DM Mono | 500 | `10px` | `0.08em` uppercase | `--ink-muted` |
| Form input | DM Sans | — | `13px` | normal | `--ink` |
| Generate panel heading | Syne | 700 | `14px` | `-0.01em` | `--ink` |
| Credit preview value | DM Mono | 500 | `12px` | normal | `--ink` |
| Topup credit count | Syne | 800 | `18px` | `-0.03em` | `--ink` |
| Topup price | DM Mono | 500 | `11px` | normal | `--red` |
| User name | DM Sans | 500 | `13px` | normal | `--sidebar-active` |
| User plan | DM Sans | 300 | `11px` | normal | `--sidebar-text` |
| Toast message | DM Sans | 400 | `13px` | normal | `white` |
| Modal title | Syne | 700 | `17px` | `-0.02em` | `--ink` |

---

## Spacing & Shape

### Border Radius

| Token | Value | Used On |
|---|---|---|
| `--radius` | `6px` | Buttons, form inputs, tags, small cards, nav items |
| `--radius-lg` | `10px` (dashboard) / `12px` (landing) | Panels, large cards, modals, pricing cards |
| `100px` (inline) | `100px` | Pills, badges, progress bars, filter tabs |

---

### Shadow Scale

| Token | Value | Used On |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(10,13,20,0.06), 0 2px 8px rgba(10,13,20,0.04)` | Stat cards hover, subtle lifts |
| `--shadow` | `0 1px 3px rgba(10,13,20,0.08), 0 4px 16px rgba(10,13,20,0.06)` | Feature cards hover, pricing cards hover |
| `--shadow-lg` | `0 2px 8px rgba(10,13,20,0.08), 0 16px 48px rgba(10,13,20,0.12)` | Modals, pricing card featured, toasts |
| Button (red resting) | `0 1px 2px rgba(232,50,26,0.2), 0 4px 16px rgba(232,50,26,0.18)` | Primary CTA buttons |
| Button (red hover) | `0 1px 2px rgba(232,50,26,0.3), 0 8px 24px rgba(232,50,26,0.22)` | Primary CTA hover |

---

## Status Badge Colours

| Status | Background | Border | Text | Used On |
|---|---|---|---|---|
| Published | `rgba(14,110,106,0.1)` — teal | — | `--teal` `#0E6E6A` | Post list |
| Draft | `rgba(200,146,26,0.12)` — gold | — | `--gold` `#C8921A` | Post list |
| Generating | `rgba(232,50,26,0.12)` — red | — | `--red` `#E8321A` | Active post row |
| Active (workspace) | — | — | `--teal` `#0E6E6A` | Workspace panel |

---

## Interactive State Colours

### Buttons

| Element | Resting | Hover | Active |
|---|---|---|---|
| Primary (red) | `bg #E8321A` | `bg #D42A12` | — |
| Ghost / secondary | `bg --surface-2, border --border` | `bg --surface-3, border --border-dk` | — |
| Nav CTA | `bg --ink (#0A0D14)` | `opacity 0.82` | — |
| Top-up (sidebar) | `bg rgba(232,50,26,0.15)` | `bg rgba(232,50,26,0.25)` | — |
| Generate (dashboard) | `bg #E8321A` | `bg #D42A12` | — |
| Post action | `transparent` | `bg --surface-2, border --border` | — |
| Post action primary | `bg --red-light, color --red` | `bg #FFDFDA` | — |

### Form Inputs (Dashboard)

| State | Background | Border |
|---|---|---|
| Resting | `--bg` | `--border` |
| Focus | `--surface` (white) | `--border-dk` |
| Placeholder text | — | — | colour `--ink-faint` |

### Nav Items (Sidebar)

| State | Background | Text opacity |
|---|---|---|
| Default | transparent | 55% |
| Hover | `rgba(255,255,255,0.06)` | 80% |
| Active | `rgba(255,255,255,0.08)` | 95% |

---

## Progress Bar Colours

| Context | Gradient | Trigger |
|---|---|---|
| Credit bar — healthy (>50%) | `#0E6E6A → #14A89F` | Default |
| Credit bar — warning (20–50%) | `#C8921A → #E0A820` | Class `.warn` |
| Credit bar — danger (<20%) | `#E8321A → #F04020` | Class `.danger` |
| Generation progress bar | `#E8321A → #F04428` | Animated pulse |
| Stat card credit (healthy) | `#0E6E6A → #14A89F` | Default |
| Stat card credit (warning) | `#C8921A → #E0A820` | Class `.warn` |

---

## Gradients

| Location | Value |
|---|---|
| Hero radial glow | `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(232,50,26,0.06) 0%, transparent 70%)` |
| Final CTA radial glow | `radial-gradient(ellipse 60% 80% at 50% 120%, rgba(232,50,26,0.07) 0%, transparent 70%)` |
| Sidebar credit bar fill | `linear-gradient(90deg, #0E6E6A, #14A89F)` |
| Generating bar fill | `linear-gradient(90deg, #E8321A, #F04428)` |
| Workspace avatar — Gabriel's Blog | `linear-gradient(135deg, #0E6E6A, #0A4F4D)` |
| Workspace avatar — Spanish Content | `linear-gradient(135deg, #C8921A, #9E6E10)` |
| Workspace avatar — Client Work | `linear-gradient(135deg, #2B4FBF, #1A3399)` |
| User avatar | `linear-gradient(135deg, #E8321A, #C01A06)` |
| Sidebar logo mark | flat `#E8321A` |

---

## Colour Roles Summary

| Colour | Hex | Every context it appears |
|---|---|---|
| **Red** `#E8321A` | Primary CTA buttons, logo "MyNextBlog" text, eyebrow tag dot, step numbers, H3 headings, pricing card "Most Popular" badge ring, comparison "YOU ARE HERE" badge, section label accent, sidebar logo mark, user avatar gradient, generating progress bar, low-credit danger state, top-up button on sidebar, nav badge (red variant), post action primary button, modal confirm button |
| **Dark Red** `#D42A12` | Button hover state for all red buttons |
| **Deep Red** `#C01A06` | User avatar gradient end stop only |
| **Teal** `#0E6E6A` | Published status, SEO score, check marks (pricing + comparison), credit progress bar (healthy), "Active" workspace label, credit transaction highlight row, workspace avatar (Gabriel's Blog), `.check` symbols |
| **Gold** `#C8921A` | Draft status badges, testimonial stars ★, warning credit bar, `.tag--gold`, `.partial` in comparison table |
| **Ink** `#0A0D14` | All primary text, nav logo text, headings, featured pricing card border, pricing badge background, nav sticky CTA background, toast background |
| **Sky Blue** *(comparison only)* | n/a — not used in primary theme |

---

## CSS Custom Properties — Quick Copy

### Landing Page `:root`
```css
:root {
  /* Ink / Text */
  --ink:       #0A0D14;
  --ink-soft:  #3A3F50;
  --ink-muted: #7A8099;

  /* Surfaces */
  --surface:   #F5F4F0;
  --surface-2: #EEECE7;
  --white:     #FDFCFA;

  /* Accent — Red */
  --red:       #E8321A;
  --red-light: #FFF0ED;

  /* Warning — Gold */
  --gold:      #C8921A;
  --gold-light:#FFF8EC;

  /* Success — Teal */
  --teal:      #0E6E6A;
  --teal-light:#E8F5F4;

  /* Borders */
  --border:    #DDD9D1;
  --border-dk: #B8B2A8;

  /* Typography */
  --font-display: 'Syne', sans-serif;
  --font-body:    'DM Sans', sans-serif;
  --font-mono:    'DM Mono', monospace;

  /* Shape */
  --radius:    6px;
  --radius-lg: 12px;

  /* Shadows */
  --shadow:    0 1px 3px rgba(10,13,20,0.08), 0 4px 16px rgba(10,13,20,0.06);
  --shadow-lg: 0 2px 8px rgba(10,13,20,0.08), 0 16px 48px rgba(10,13,20,0.12);
}
```

### Dashboard `:root`
```css
:root {
  /* Ink / Text */
  --ink:        #0A0D14;
  --ink-soft:   #3A3F50;
  --ink-muted:  #7A8099;
  --ink-faint:  #B0B6C8;

  /* Surfaces */
  --bg:         #F5F4F0;
  --surface:    #FDFCFA;
  --surface-2:  #EEECE7;
  --surface-3:  #E6E3DC;
  --white:      #FFFFFF;

  /* Sidebar */
  --sidebar-bg:     #0F1219;
  --sidebar-2:      #181D28;
  --sidebar-border: rgba(255,255,255,0.07);
  --sidebar-text:   rgba(255,255,255,0.55);
  --sidebar-active: rgba(255,255,255,0.95);

  /* Accent — Red */
  --red:        #E8321A;
  --red-dim:    rgba(232,50,26,0.12);
  --red-light:  #FFF0ED;

  /* Warning — Gold */
  --gold:       #C8921A;
  --gold-dim:   rgba(200,146,26,0.12);
  --gold-light: #FFF8EC;

  /* Success — Teal */
  --teal:       #0E6E6A;
  --teal-dim:   rgba(14,110,106,0.12);
  --teal-light: #E8F5F4;

  /* Positive (used in credit remaining) */
  --green:      #1A7A4A;
  --green-dim:  rgba(26,122,74,0.1);

  /* Borders */
  --border:     #E0DDD6;
  --border-dk:  #C8C3BA;

  /* Typography */
  --font-display: 'Syne', sans-serif;
  --font-body:    'DM Sans', sans-serif;
  --font-mono:    'DM Mono', monospace;

  /* Shape */
  --radius:    6px;
  --radius-lg: 10px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(10,13,20,0.06), 0 2px 8px rgba(10,13,20,0.04);
  --shadow:    0 1px 3px rgba(10,13,20,0.08), 0 4px 16px rgba(10,13,20,0.07);
  --shadow-lg: 0 2px 8px rgba(10,13,20,0.1), 0 16px 40px rgba(10,13,20,0.12);
}
```

---

## Palette at a Glance

```
INK SCALE          SURFACES           ACCENT         SEMANTIC
──────────         ──────────         ──────         ────────
#0A0D14  ████      #FDFCFA  ████      #E8321A  ████  #0E6E6A  ████  Teal / Success
#3A3F50  ████      #F5F4F0  ████      #FFF0ED  ████  #C8921A  ████  Gold / Warning
#7A8099  ████      #EEECE7  ████      #D42A12  ████  #1A7A4A  ████  Green / Positive
#B0B6C8  ████      #E6E3DC  ████

SIDEBAR (dark surface)
#0F1219  ████      #181D28  ████
```
