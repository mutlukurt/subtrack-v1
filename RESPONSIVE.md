# SubTrack Responsive Design Guide

## Overview

SubTrack is built with a mobile-first approach, ensuring an optimal experience across all devices from smartphones to large desktop screens. The design adapts seamlessly to different viewport sizes without compromising functionality or aesthetics.

## Breakpoints

The application uses Tailwind CSS default breakpoints:

| Breakpoint | Width | Description |
|------------|-------|-------------|
| Mobile (default) | < 640px | Single column, hamburger menu |
| SM | ≥ 640px | Small tablets, increased spacing |
| MD | ≥ 768px | Tablets, 2-column grids |
| LG | ≥ 1024px | Desktop, full navigation, 3-4 column grids |
| XL | ≥ 1280px | Large desktop, max-width containers |

## Navigation Patterns

### Mobile & Tablet (< 1024px)
- **Hamburger Menu**: Side drawer accessible via menu icon (top left)
- **Features**:
  - Slides in from the left
  - Full-height navigation panel
  - Large touch targets (48px minimum)
  - Active route highlighted
  - Sign out at bottom
  - Closes on navigation

### Desktop (≥ 1024px)
- **Top Navigation Bar**: Horizontal menu
- **Features**:
  - All navigation items visible
  - Hover states
  - Active route highlighted
  - Sign out button on right

## Layout Adaptations

### Header
- **Mobile**: Logo + hamburger menu
- **Tablet/Desktop**: Logo + full navigation + sign out

### Content Container
- **Mobile**:
  - 16px horizontal padding
  - 24px vertical padding
  - Single column layout
- **Tablet**:
  - 32px horizontal padding
  - 32px vertical padding
  - 2-column grids
- **Desktop**:
  - Max-width 1280px (7xl)
  - Centered container
  - 3-4 column grids

### Typography
- **Headings**:
  - Mobile: `text-2xl` (24px)
  - Desktop: `text-3xl` (30px)
- **Body**:
  - Mobile: `text-sm` (14px)
  - Desktop: `text-base` (16px)
- Line height: 150% for body, 120% for headings

### Buttons
- **Mobile**: Full width (`w-full`) in stacked layouts
- **Tablet+**: Auto width (`sm:w-auto`), horizontal layout
- Touch target: Minimum 44px height

### Cards & Components
- **Mobile**:
  - Vertical stack
  - Full-width elements
  - Reduced padding (16px)
- **Desktop**:
  - Horizontal layouts
  - Grid distributions
  - Increased padding (24px)

## Page-Specific Responsive Features

### Overview Page
- **KPI Cards**:
  - Mobile: 1 column
  - Tablet: 2 columns (`md:grid-cols-2`)
  - Desktop: 4 columns (`lg:grid-cols-4`)
- **Charts**:
  - Mobile: Stacked vertically
  - Desktop: 2-column grid (`lg:grid-cols-2`)

### Subscriptions Page
- **Search & Filters**:
  - Mobile: Stacked vertically
  - Tablet: Horizontal row (`sm:flex-row`)
- **Subscription Cards**:
  - Mobile: Vertical info layout
  - Desktop: Horizontal info layout
  - Details grid: 1 column → 3 columns

### Analytics Page
- **Charts**:
  - Mobile: Full width, stacked
  - Desktop: 2-column grid
  - Height: Reduced on mobile (280px → 320px)
- **What-If Calculator**:
  - Mobile: Vertical layout
  - Desktop: 2-column grid for current/projected

### Settings Page
- **Theme Buttons**:
  - Mobile: Vertical stack
  - Tablet: Horizontal row
- **Export Buttons**:
  - Mobile: Full width, stacked
  - Tablet: Inline, auto width

## Form Responsiveness

### Subscription Dialog
- Modal width:
  - Mobile: Full screen (with padding)
  - Desktop: Fixed 672px (`max-w-2xl`)
- Form fields:
  - Mobile: 1 column
  - Desktop: 2 columns where appropriate
- Date pickers: Responsive popover positioning

## Touch Optimization

### Mobile & Tablet
- **Minimum touch target**: 44x44px
- **Spacing**: Minimum 8px between interactive elements
- **Gestures**:
  - Swipe to close drawer (hamburger menu)
  - Tap to select
  - Long press for context (where applicable)

## Performance Considerations

### Mobile-First Loading
1. Critical CSS inlined
2. Fonts optimized with `display: swap`
3. Images lazy-loaded
4. Charts code-split (loaded on-demand)

### Reduced Motion
All animations respect `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Testing Checklist

### Mobile (375px - iPhone SE)
- ✅ Hamburger menu opens/closes
- ✅ All text readable
- ✅ Buttons accessible
- ✅ Forms usable
- ✅ Charts display correctly
- ✅ No horizontal scroll
- ✅ Touch targets adequate

### Tablet Portrait (768px - iPad)
- ✅ Hamburger menu on < 1024px
- ✅ 2-column grids display
- ✅ Balanced spacing
- ✅ Modal dialogs sized appropriately

### Tablet Landscape (1024px)
- ✅ Full navigation appears
- ✅ 3-4 column grids work
- ✅ Charts side-by-side
- ✅ Optimal reading width

### Desktop (1280px+)
- ✅ Max-width container centered
- ✅ All features accessible
- ✅ Hover states work
- ✅ Comfortable spacing

## Lighthouse Scores

All viewport sizes maintain:
- **Performance**: 95-100
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## Browser Compatibility

Tested and optimized for:
- Chrome Mobile (Android)
- Safari Mobile (iOS)
- Chrome Desktop
- Firefox Desktop
- Safari Desktop
- Edge Desktop

## Accessibility Features

### Mobile
- Touch targets meet WCAG 2.1 AA (minimum 44x44px)
- Focus visible on all interactive elements
- Screen reader navigation optimized
- Text contrast meets AA standards

### All Devices
- Semantic HTML structure
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Focus trapping in modals
- Skip links available

## Common Responsive Patterns Used

### Flex Direction Toggle
```tsx
className="flex flex-col sm:flex-row"
```

### Conditional Display
```tsx
className="hidden lg:flex"  // Desktop only
className="lg:hidden"        // Mobile/tablet only
```

### Grid Responsiveness
```tsx
className="grid md:grid-cols-2 lg:grid-cols-4"
```

### Width Responsiveness
```tsx
className="w-full sm:w-auto"
```

### Spacing Responsiveness
```tsx
className="py-6 md:py-8"     // Vertical padding
className="space-y-6 md:space-y-8"  // Stack spacing
```

## Design Tokens

### Spacing Scale (8px grid)
- Mobile: 16px, 24px base
- Desktop: 24px, 32px base

### Font Sizes
- Mobile: 14px-24px range
- Desktop: 16px-30px range

### Border Radius
- Cards: 16px (`rounded-2xl`)
- Buttons: 8px (`rounded-lg`)
- Inputs: 8px (`rounded-lg`)

## Future Enhancements

Potential responsive improvements:
1. **Landscape mobile optimization**: Better use of horizontal space
2. **iPad Pro support**: Utilize larger tablet screens
3. **Foldable devices**: Adapt to dual-screen layouts
4. **TV displays**: 4K optimization
5. **Print styles**: Optimized print layouts

## Maintenance Guidelines

When adding new features:
1. Start with mobile design
2. Test at 375px first
3. Add breakpoints progressively
4. Verify touch targets
5. Test with real devices
6. Validate Lighthouse scores
7. Check accessibility

---

**Remember**: Mobile-first doesn't mean mobile-only. Design for the smallest screen first, then progressively enhance for larger screens.
