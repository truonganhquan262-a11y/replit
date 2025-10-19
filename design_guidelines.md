# Design Guidelines: Smart Travel Discovery Application

## Design Approach
**Reference-Based Approach** - Drawing inspiration from Google Maps, Airbnb, and modern travel discovery platforms. This approach prioritizes visual discovery, trust signals, and intuitive location browsing while maintaining professional credibility for a location-based service.

## Core Design Principles
1. **Visual Discovery First** - Photos and imagery drive engagement and decision-making
2. **Trust & Credibility** - Ratings, reviews, and verified information prominently displayed
3. **Map-Centric Navigation** - Google Maps integration as the primary exploration tool
4. **Scannable Information** - Quick-read cards with essential details at a glance
5. **Personalized Experience** - AI recommendations feel natural and helpful, not intrusive

---

## Color Palette

### Primary Colors
- **Primary Brand**: 20 85% 55% (vibrant teal-blue, energetic and trustworthy)
- **Primary Dark**: 20 85% 45% (for hover states and emphasis)

### Dark Mode
- **Background**: 220 15% 8% (deep charcoal, not pure black)
- **Surface**: 220 12% 12% (card backgrounds)
- **Surface Elevated**: 220 10% 16% (elevated cards, modals)

### Light Mode  
- **Background**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (pure white for cards)
- **Border**: 220 10% 90% (subtle dividers)

### Semantic Colors
- **Success/High Rating**: 142 70% 45% (green for 4.5+ star ratings)
- **Warning**: 38 90% 50% (amber for moderate ratings)
- **Text Primary**: 220 15% 95% (dark mode) / 220 25% 15% (light mode)
- **Text Secondary**: 220 10% 65% (dark mode) / 220 15% 45% (light mode)

---

## Typography

### Font Families
- **Primary**: 'Inter' from Google Fonts - Modern, highly legible, excellent for UI
- **Accent**: 'Poppins' from Google Fonts - For headings and emphasis, friendly and approachable

### Type Scale
- **Hero Heading**: 48px (3rem) / 600 weight / Poppins / tight leading
- **Section Heading**: 32px (2rem) / 600 weight / Poppins / tight leading  
- **Card Title**: 20px (1.25rem) / 600 weight / Inter / normal leading
- **Body Text**: 16px (1rem) / 400 weight / Inter / relaxed leading
- **Caption/Meta**: 14px (0.875rem) / 400 weight / Inter / normal leading
- **Small Text**: 12px (0.75rem) / 400 weight / Inter / tight leading

---

## Layout System

### Spacing Primitives
Consistently use Tailwind units: **2, 3, 4, 6, 8, 12, 16, 20, 24**
- Micro spacing: p-2, gap-3, m-4
- Component spacing: p-6, p-8, gap-6
- Section spacing: py-16, py-20, py-24

### Grid System
- **Container**: max-w-7xl for main content areas
- **Map Section**: Full viewport width with overlay UI elements
- **Location Cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- **Filters/Controls**: Sticky positioning with backdrop blur

---

## Component Library

### Navigation
- **Top Bar**: Sticky header with logo, search input, and user profile
- Backdrop blur effect (backdrop-blur-md) when scrolling over map
- Height: h-16 with py-4 padding
- Include category toggles (Restaurants, Groceries, Hotels) as pill buttons

### Map Container
- **Full-screen Google Maps** with rounded overlay cards
- Floating controls: zoom, center location, filter panel
- Map markers: Custom colored pins matching category (teal for restaurants, purple for groceries, orange for hotels)

### Location Cards
- **Photo-first design**: Large cover image (aspect-ratio 16:9)
- **Rating Display**: Star icons (gold/yellow) + numerical rating + review count
- **Distance Badge**: Absolute positioned on image, top-right corner with backdrop blur
- **Content Layout**: 
  - Title (card heading size, 600 weight)
  - Rating row with stars and distance
  - Brief description (2 lines, truncated)
  - Price range indicator ($-$$$) and category tag
- **Card Styling**: rounded-xl, shadow-lg on hover, transition-all duration-300
- **Spacing**: p-4 internal padding, gap-3 between elements

### Filter Panel
- **Slide-out drawer** from left side on mobile, fixed sidebar on desktop
- **Filter Groups**: 
  - Distance slider (1km - 10km)
  - Rating threshold (4+ stars default)
  - Price range checkboxes
  - Open Now toggle
- Rounded checkboxes and switches with primary color accent
- Apply/Reset buttons at bottom

### AI Recommendation Section
- **Personalized card carousel** showing "Recommended for You"
- Horizontal scroll on mobile, 3-column grid on desktop
- Subtle gradient background (primary color at 5% opacity)
- Icon: sparkle/star to indicate AI-powered
- Explanation text: "Based on your preferences and search history"

### Reviews Display
- **User avatar + name + rating** in row layout
- Review text with "Read more" expansion
- Timestamp in secondary text color
- Helpful/Not helpful buttons (thumbs up/down outline icons)

### Detail Modal/Page
- **Hero image gallery** with thumbnail navigation
- **Information Grid**: 
  - Left: Photos, description, reviews
  - Right: Quick info (hours, contact, price range), Map snippet, "Get Directions" CTA
- Sticky "Save" and "Share" buttons floating on image
- Breadcrumb navigation at top

---

## Images

### Hero Section (Landing/Home)
- **Large hero image**: Travel/discovery lifestyle shot showing people exploring or enjoying local experiences
- Overlay gradient (bottom to top, black at 60% to transparent)
- Centered search bar with autocomplete over hero
- Height: 70vh on desktop, 60vh on mobile

### Location Card Images
- High-quality photos of restaurants, hotel rooms, grocery store interiors
- Consistent aspect ratio 16:9 for grid uniformity
- Lazy loading with blur-up placeholder effect

### Icons
- Use Heroicons for consistency (outline style for inactive, solid for active states)
- Map pin icons, star ratings, filter icons, user profile icons

---

## Interactions & Animations

### Micro-interactions
- Card hover: slight scale (scale-105) + shadow increase
- Button hover: brightness adjustment, no elaborate animations
- Map marker click: pulse animation + info window popup
- Star ratings: Fill animation on load (stagger effect)

### Transitions
- Page transitions: Fade + slight slide (200ms duration)
- Modal open/close: Scale from center (300ms)
- Filter panel: Slide from edge (250ms)

### Loading States
- Skeleton screens for location cards (pulsing gray boxes)
- Map loading: Spinner with brand color
- Infinite scroll: Load more cards as user scrolls

---

## Accessibility & Responsiveness

### Dark Mode
- Default to system preference
- Toggle switch in navigation bar
- All text maintains WCAG AA contrast ratios
- Form inputs with visible borders in dark mode (border-gray-700)

### Mobile Optimization
- Bottom navigation bar for category switching
- Expandable filter button (floating action button)
- Swipeable card carousel for recommendations
- Larger touch targets (min 44x44px)

### Breakpoints
- Mobile: Default (< 768px) - Single column, stacked layout
- Tablet: md (768px+) - 2-column cards, side-by-side filters
- Desktop: lg (1024px+) - 3-column cards, persistent filter sidebar
- Wide: xl (1280px+) - Max-width container, more generous spacing