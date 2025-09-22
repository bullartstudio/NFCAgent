# Design Guidelines: Platforma Aktywacji Marketingu Osobistego

## Design Approach
**Reference-Based Approach** - Drawing inspiration from professional platforms like LinkedIn and modern SaaS applications, with emphasis on trust and credibility essential for the insurance industry.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Dark mode: 220 15% 12% (deep navy background)
- Light mode: 220 20% 98% (crisp white background)
- Brand primary: 210 100% 50% (professional blue)
- Brand secondary: 210 15% 25% (charcoal gray)

**Accent Colors:**
- Success: 142 69% 45% (trust green for conversions)
- Warning: 38 92% 55% (amber for notifications)
- Error: 0 65% 55% (professional red)

### B. Typography
- **Primary:** Inter (Google Fonts) - clean, professional readability
- **Display:** Poppins (Google Fonts) - modern headings and CTAs
- **Sizes:** Consistent scale using text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl

### C. Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent padding: p-4, p-6, p-8
- Margins: m-2, m-4, m-8
- Component spacing: gap-4, gap-6, gap-8

### D. Component Library

**Navigation:**
- Clean header with logo, main navigation, and user menu
- Sidebar navigation for dashboard sections
- Breadcrumb navigation for deep pages

**Forms:**
- Professional form styling with proper labels
- Input focus states with brand blue outline
- Validation states with clear error messaging
- Multi-step forms for profile creation

**Data Displays:**
- Card-based layout for agent profiles
- Clean tables for lead management
- Statistics cards with icons and metrics
- QR code display components

**CTAs & Buttons:**
- Primary: Brand blue with white text
- Secondary: Outline style with brand blue border
- Ghost: Minimal style for subtle actions

### E. Key Sections

**Landing Page:**
- Professional hero section highlighting platform benefits
- Feature showcase with insurance industry focus
- Social proof section with testimonials
- Clear pricing/demo CTA

**Dashboard:**
- Overview cards showing key metrics
- Quick actions for profile management
- Recent leads and activity feed
- Pixel tracking status indicators

**Profile Builder:**
- Step-by-step wizard interface
- Live preview of digital profile
- Photo upload with professional guidelines
- QR code generation and download

**Lead Management:**
- Filterable table with contact details
- Interaction timeline for each lead
- Export capabilities for CRM integration
- Analytics dashboard with conversion metrics

## Images
- **Hero Image:** Professional insurance agent using mobile device, modern office setting
- **Feature Icons:** Use Heroicons for consistency (user-circle, chart-bar, qr-code, etc.)
- **Profile Placeholders:** Professional headshot placeholders
- **Dashboard Graphics:** Simple illustrations for empty states and onboarding

## Professional Insurance Focus
- Conservative color choices building trust
- Clear hierarchy emphasizing credibility
- Minimal animations to maintain professionalism
- Mobile-first design for field agents
- Clean, uncluttered interfaces prioritizing functionality