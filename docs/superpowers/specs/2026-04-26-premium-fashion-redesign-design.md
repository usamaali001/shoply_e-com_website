# Premium Fashion Redesign Design

## Context

The current app is a basic Next.js e-commerce storefront for a small fashion/lifestyle catalog. It already has product listing, product detail, quick view, cart drawer, cart page, checkout page, theme support, Tailwind UI primitives, Zustand cart state, and motion dependencies.

The desired direction is premium minimal fashion/lifestyle. The app should feel like a refined fashion storefront, not a starter template or a technology demo.

## Goals

- Make the first screen clearly communicate a premium fashion/lifestyle store.
- Improve product discovery on desktop and mobile.
- Add subtle, modern motion without making shopping interactions feel noisy.
- Improve cart and checkout confidence.
- Fix current technical blockers before polishing the UI.

## Non-Goals

- No real payment integration in this pass.
- No real Supabase product/auth migration in this pass.
- No large admin system, order history, or inventory backend.
- No complex animation framework beyond the dependencies already present.

## Design Direction

Use an editorial commerce style:

- Palette: white, black, soft neutral grays, and one muted olive accent.
- Typography: stronger fashion editorial hierarchy, short headings, tighter body copy.
- Layout: generous spacing, clean grids, direct product imagery, restrained borders.
- Corners: keep UI radius modest, generally 8px to 12px for premium controls and cards.
- Motion: subtle fade, lift, scale, and drawer transitions. Avoid loud gradients, floating decorative shapes, and excessive animation.

## Phase Zero: Baseline Fixes

Before UI implementation, fix the current build and type blockers:

- Remove empty route-conflicting files:
  - `app/api/products/page.tsx`
  - `app/api/products/[slug]/page.tsx`
- Fix or remove the unused `components/ui/globe.tsx` type errors caused by unsupported `onRender` options in the installed `cobe` types.
- Configure linting so `npm run lint` runs non-interactively.
- Keep existing user worktree changes intact.

## Homepage

Replace the current tech-stack starter hero with a fashion storefront hero.

Structure:

1. Hero section with premium copy, product/lifestyle imagery, and two clear calls to action.
2. Category tiles for Shoes, Watches, Bags, and Accessories.
3. Curated product grid for featured or new arrivals.
4. Trust strip for shipping, returns, and secure checkout.
5. Small editorial section with lifestyle copy.

Hero copy should be customer-facing. Example:

- Headline: "Essentials for modern everyday wear."
- Support text: "Refined pieces selected for clean lines, easy movement, and daily use."
- Primary action: "Shop New Arrivals"
- Secondary action: "Explore Essentials"

Motion:

- Fade and slight upward reveal for hero copy.
- Soft image reveal for the hero visual.
- Staggered product-card entrance.
- Hover lift for category tiles and cards.

## Product Listing

The product listing should feel like a polished boutique catalog.

Changes:

- Add a compact page header with collection-style copy.
- Improve filters with a search input, category segmented controls, sort select, and a reset filters action.
- Add a mobile filter sheet or drawer.
- Add price range support once product data supports enough products.
- Show active filter state and result count.
- Improve empty state with a clear reset action.
- Keep the product grid stable across hover states so cards do not shift layout.

Product cards:

- Add wishlist icon button.
- Keep quick view visible on touch/mobile rather than hover-only.
- Show sale percentage when `originalPrice` exists.
- Show category, rating, title, price, and concise add-to-cart action.
- Use image hover scale and subtle card lift.
- Avoid large rounded cards or decorative gradients.

## Product Detail

The product detail page should prioritize product confidence and purchase intent.

Changes:

- Add breadcrumb navigation.
- Improve gallery with selected thumbnail state and smooth image transition.
- Add size selector for fashion products.
- Add quantity control.
- Add wishlist action.
- Replace hard-coded review text with product-backed `reviewCount`; hide the count when the field is absent.
- Add trust details for delivery, returns, and secure checkout.
- Add a sticky mobile add-to-cart bar.
- Keep related products as a lower section.

## Quick View

Replace the custom overlay with an accessible dialog component.

Requirements:

- Trap focus while open.
- Close on Escape and overlay click.
- Provide accessible title/description.
- Animate open and close with fade/scale.
- Support image, product summary, price, size selector, and add-to-cart.
- Do not rely on hover-only controls for mobile users.

## Cart

The cart should feel immediate and reassuring.

Changes:

- Animate the drawer slide-in and overlay fade.
- Show item count and subtotal.
- Add shipping threshold messaging, such as "Free shipping over $150".
- Persist cart state with Zustand persistence.
- Improve quantity controls with compact icon buttons and accessible labels.
- Add empty cart CTA to products.
- Keep checkout and view cart actions clear.

## Checkout

Checkout remains mock-only, but it should not look or behave like an unfinished form.

Changes:

- Add basic form labels and validation.
- Disable place order until required fields are valid and cart has items.
- Add order summary with subtotal, shipping, estimated total.
- Add mock success state or redirect to a simple confirmation screen.
- Remove customer-facing text that says payment integration is intentionally not connected.
- Label the mock flow as "Demo checkout" in subdued helper text.

## Navigation And Footer

Navigation:

- Add mobile menu for Home, Products, and Login.
- Add active route styling.
- Keep theme toggle and cart accessible.
- Rename Login to Account.

Footer:

- Replace tech-stack text with store links and trust copy.
- Include categories and support links. Do not add newsletter capture in the first pass.

## Data Model Adjustments

Extend mock product data conservatively:

- `reviewCount?: number`
- `sizes?: string[]`
- `colors?: string[]`
- `isNew?: boolean`
- `stockStatus?: "In stock" | "Low stock" | "Sold out"`

These fields support fashion UX without introducing backend complexity.

## Components

Likely new or changed components:

- `HeroSection`
- `ProductCard`
- `ProductGrid`
- `ProductFilters`
- `ProductQuickView`
- `ProductDetailPage`
- `CartDrawer`
- `CartItem`
- `CheckoutPage`
- New `CategoryTiles`
- New `TrustStrip`
- New `SizeSelector`
- New `QuantitySelector`
- New `MobileNav`

Reuse existing UI primitives from `components/ui` where possible.

## Error Handling And States

- Product listing shows a useful empty state and reset filters button.
- Checkout validates missing fields before placing an order.
- Cart prevents checkout when empty.
- Product detail handles missing products through `notFound`.
- Image-heavy areas keep stable aspect ratios and muted loading backgrounds.

## Testing And Verification

Required verification:

- `npm run build`
- `npx tsc --noEmit`
- `npm run lint` after ESLint configuration
- Manual desktop and mobile browser check for:
  - Homepage hero and category tiles
  - Product filters
  - Quick view dialog
  - Product detail size/quantity flow
  - Cart drawer
  - Checkout validation

Visual checks:

- No text overflow on mobile.
- No hover-only required actions.
- No layout shift when cards animate or buttons appear.
- Dark mode remains usable with sufficient contrast.

## Implementation Order

1. Fix build/type/lint baseline.
2. Update product mock data and types.
3. Redesign global theme tokens and footer/navigation.
4. Redesign homepage sections.
5. Upgrade product listing, filters, and product cards.
6. Upgrade quick view to accessible dialog.
7. Upgrade product detail purchase flow.
8. Upgrade cart persistence, drawer motion, and checkout validation.
9. Run verification and polish responsive issues.
