# Hotel Services Website - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from luxury hospitality leaders (Airbnb, Booking.com) combined with the upscale property aesthetic shown in the reference images. This is an experience-focused application where visual appeal and trust-building are paramount for conversion.

## Design Principles
- **Luxury & Trust**: Reflect the upscale property quality shown in reference images
- **Cultural Sensitivity**: Seamless Arabic/English experience with proper RTL handling
- **Mobile-First Hospitality**: Large touch targets, easy browsing, quick booking flow
- **Visual Storytelling**: Let property imagery drive engagement

---

## Typography

**Font Families** (via Google Fonts):
- Primary: **Playfair Display** (serif) - Headings, luxury feel
- Secondary: **Inter** (sans-serif) - Body text, UI elements
- Arabic: **Noto Kufi Arabic** - All Arabic content

**Hierarchy**:
- Hero Headline: Playfair Display, 48-64px (mobile: 32-40px), font-weight 600
- Section Headings: Playfair Display, 32-40px (mobile: 24-28px), font-weight 600
- Subheadings: Inter, 20-24px, font-weight 600
- Body Text: Inter, 16-18px, font-weight 400, line-height 1.6
- Small Text/Captions: Inter, 14px, font-weight 400

---

## Layout System

**Spacing Units**: Tailwind units of **4, 6, 8, 12, 16, 20, 24** (e.g., p-4, m-8, gap-6)

**Containers**:
- Full-width hero sections with inner max-w-7xl
- Content sections: max-w-6xl mx-auto
- Form containers: max-w-2xl
- Text content: max-w-prose

**Grid System**:
- Gallery: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Features/Services: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8
- Mobile: Always single column with generous spacing

---

## Component Library

### Navigation
- **Desktop**: Horizontal nav with language switcher (EN/AR globe icon), sticky on scroll
- **Mobile**: Hamburger menu (full-screen overlay), large touch targets (min 44px)
- Logo left (or right in RTL), primary CTA "Book Now" button right (left in RTL)

### Hero Section (Home Page)
- **Full-viewport height** (80-90vh) with property imagery from reference photos
- Large headline overlay with semi-transparent dark gradient backdrop
- Primary CTA button with blur background effect (backdrop-blur-md)
- Subheadline highlighting unique selling points
- Scroll indicator at bottom

### Service/Feature Cards
- **2-column layout** on tablet, **4-column** on desktop
- Each card: Icon/image top, title (Playfair), short description, subtle hover lift effect
- Examples: Room Service, Pool Access, Restaurant, Event Spaces

### Gallery Page
- **Masonry/grid layout** with category filters at top (All, Rooms, Pool, Restaurant, Lobby)
- Lightbox with swipe gestures, captions in current language
- Loading states with skeleton screens

### Booking Form
- **Multi-step visual progress** indicator (Steps: Details → Date/Time → Payment → Confirm)
- Large date picker, clear time slot buttons for daily bookings
- Payment certificate upload area with drag-drop visual feedback
- Terms checkbox with inline link to modal
- Prominent submit button, disabled states while processing

### Contact Section
- **2-column layout**: Contact form left, info/map right
- Floating action buttons for WhatsApp, Instagram, Facebook (fixed bottom-right on mobile)
- Icons from Heroicons, sizes 20-24px minimum for touch

### Feedback Form
- Star rating component (large, tappable stars)
- Simple single-column form with generous spacing
- Thank you state with animation

### Admin Dashboard
- **Sidebar navigation** (collapsible on mobile)
- Data tables with filters, status badges (Pending/Approved/Rejected)
- Action buttons clearly separated, confirmation modals for approve/reject

---

## Images

**Hero Images**: 
- Use reference property images showing pools, architecture, outdoor spaces
- Minimum 1920x1080px, optimized WebP format
- Apply dark overlay gradient (from transparent to rgba(0,0,0,0.4)) for text readability

**Gallery Images**:
- Showcase hotel rooms, pool areas, restaurant, lobby from reference photos
- Categorize: Rooms, Pool & Outdoor, Dining, Events, Amenities
- Maintain consistent aspect ratio (4:3 or 3:2) for grid harmony

**Section Backgrounds**:
- Services section: Subtle property image with heavy overlay
- Testimonials: Light background or solid treatment
- CTA sections: Bold property image with text overlay

---

## RTL/LTR Handling

- **Automatic mirroring**: All layouts flip for Arabic (flex-row-reverse, text-right)
- **Preserved elements**: Numbers, logos, certain icons stay LTR
- **Navigation**: Menu items reorder right-to-left in Arabic
- **Forms**: Labels and inputs align right in Arabic
- **Directional icons**: Arrows reverse (chevron-left becomes chevron-right)

---

## Mobile Optimizations

- Touch targets minimum **44x44px**
- Sticky "Book Now" button at bottom of screen
- Gallery: Single column with infinite scroll
- Forms: Full-width inputs with large padding (p-4)
- Hamburger menu: Full-screen overlay with large links
- WhatsApp floating button: 60x60px, bottom-right corner

---

## Interactions & Feedback

- **Button states**: Subtle scale on press (scale-95), no hover effects on blur backgrounds
- **Form validation**: Inline error messages in red, success states in green
- **Loading states**: Skeleton screens for gallery, spinner for form submission
- **Toast notifications**: Top-right (top-left in RTL) for success/error messages
- **Page transitions**: Subtle fade, avoid heavy animations for perceived performance

---

## Accessibility

- Semantic HTML throughout (nav, main, section, article)
- ARIA labels for all interactive elements in both languages
- Keyboard navigation support (focus states with visible outline)
- Alt text for all images in current language
- Form labels properly associated with inputs
- Sufficient contrast ratios (WCAG AA minimum)

---

## Visual Enhancements

- **Subtle shadows**: Use sparingly on cards (shadow-md) and elevated elements
- **Rounded corners**: Consistent border-radius (rounded-lg for cards, rounded-full for buttons)
- **Transparency**: Blur effects for overlays (backdrop-blur-md)
- **Spacing rhythm**: Generous padding creates breathing room (py-16 to py-24 for sections)

---

This design framework balances luxury hospitality aesthetics with practical bilingual functionality, ensuring the property's premium positioning translates effectively across both languages and all devices.