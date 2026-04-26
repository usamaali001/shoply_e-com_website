# Premium Fashion Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the starter e-commerce UI into a premium minimal fashion/lifestyle storefront with working build, stronger product discovery, accessible quick view, better cart behavior, and mock checkout validation.

**Architecture:** Keep the existing Next.js App Router structure and Zustand cart store. Add small reusable UI helpers for quantity and size selection, extend mock data for fashion-specific purchase states, and reuse Radix-backed shadcn components for accessible dialog/sheet interactions.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Zustand, Radix UI, lucide-react, motion/react, sonner.

---

### Task 1: Baseline Build And Type Fixes

**Files:**
- Delete: `app/api/products/page.tsx`
- Delete: `app/api/products/[slug]/page.tsx`
- Modify: `components/ui/globe.tsx`
- Modify: `app/globals.css`
- Modify: `tailwind.config.ts`

- [ ] Delete the two empty API `page.tsx` files because App Router cannot have `page.tsx` and `route.ts` at the same route segment.
- [ ] Update `components/ui/globe.tsx` so `onRender` is supplied only to `createGlobe`, not to the base `COBEOptions` object, and type the render state through a local structural type.
- [ ] Add missing CSS variables used by existing UI primitives: `popover`, `input`, `ring`, `accent`, `secondary`, `destructive`.
- [ ] Add matching Tailwind color tokens and radius tokens for those CSS variables.
- [ ] Run `npx tsc --noEmit`; expected result is no TypeScript errors from `components/ui/globe.tsx`.

### Task 2: Product Data For Fashion UX

**Files:**
- Modify: `types/product.ts`
- Modify: `lib/mock-data.ts`

- [ ] Extend `Product` with `reviewCount`, `sizes`, `colors`, `isNew`, and `stockStatus`.
- [ ] Add enough fashion/lifestyle products to make filtering and grid animation meaningful.
- [ ] Keep current categories: Shoes, Watches, Bags, Accessories.
- [ ] Add review counts and size arrays to product types where purchase selection matters.
- [ ] Run `npx tsc --noEmit`; expected result is product data type-checks.

### Task 3: Shared Shopping Controls

**Files:**
- Create: `components/size-selector.tsx`
- Create: `components/quantity-selector.tsx`
- Modify: `hooks/use-cart.ts`

- [ ] Create a controlled `SizeSelector` using button chips with clear selected and disabled states.
- [ ] Create a controlled `QuantitySelector` with minus/plus icon buttons and accessible labels.
- [ ] Add Zustand persistence to cart state with `persist` from `zustand/middleware`.
- [ ] Keep cart totals as selector methods for compatibility with existing components.
- [ ] Run `npx tsc --noEmit`; expected result is no hook or component type errors.

### Task 4: Premium Shell

**Files:**
- Modify: `components/navbar.tsx`
- Modify: `components/footer.tsx`
- Modify: `app/layout.tsx`

- [ ] Add mobile navigation with `Sheet`.
- [ ] Rename Login to Account.
- [ ] Add active route styling through `usePathname`.
- [ ] Keep cart and theme controls accessible.
- [ ] Replace footer tech-stack copy with category and support links.
- [ ] Add a font smoothing and premium base class to `body`.
- [ ] Run `npx tsc --noEmit`; expected result is no shell component type errors.

### Task 5: Homepage Redesign

**Files:**
- Modify: `components/hero-section.tsx`
- Create: `components/category-tiles.tsx`
- Create: `components/trust-strip.tsx`
- Modify: `app/page.tsx`

- [ ] Replace starter hero copy with premium fashion copy.
- [ ] Use real product imagery from the mock catalog for the hero visual.
- [ ] Add category tiles for Shoes, Watches, Bags, Accessories.
- [ ] Add trust strip for shipping, returns, secure checkout, and curated essentials.
- [ ] Keep animations subtle with existing `BlurFade`.
- [ ] Run `npx tsc --noEmit`; expected result is no homepage type errors.

### Task 6: Product Listing And Cards

**Files:**
- Modify: `components/product-filters.tsx`
- Modify: `components/product-grid.tsx`
- Modify: `components/product-card.tsx`
- Modify: `app/products/page.tsx`

- [ ] Add reset filters behavior.
- [ ] Use shadcn `Select` for sort controls.
- [ ] Add mobile filter sheet.
- [ ] Show active filters and polished empty state.
- [ ] Add wishlist button, sale percentage badge, and mobile-visible quick view to product cards.
- [ ] Keep hover animation restrained and layout-stable.
- [ ] Run `npx tsc --noEmit`; expected result is no listing/card type errors.

### Task 7: Accessible Quick View And Product Detail

**Files:**
- Modify: `components/product-quick-view.tsx`
- Modify: `app/products/[slug]/page.tsx`

- [ ] Replace the custom fixed overlay with `Dialog`.
- [ ] Add size and quantity selectors to quick view.
- [ ] Add toast feedback for add-to-cart.
- [ ] Add breadcrumb, selected thumbnail state, review count, size selector, quantity selector, wishlist action, and mobile sticky add-to-cart to product detail.
- [ ] Remove hard-coded review count text.
- [ ] Run `npx tsc --noEmit`; expected result is no quick view/detail type errors.

### Task 8: Cart And Checkout

**Files:**
- Modify: `components/cart-drawer.tsx`
- Modify: `components/cart-item.tsx`
- Modify: `app/cart/page.tsx`
- Modify: `app/checkout/page.tsx`

- [ ] Use `Sheet` for cart drawer animation and focus management.
- [ ] Add shipping threshold messaging and subtotal context.
- [ ] Use compact quantity controls in cart items.
- [ ] Add checkout labels, local form validation, empty-cart guard, estimated shipping, and demo success state.
- [ ] Remove wording that says payment integration is not connected.
- [ ] Run `npx tsc --noEmit`; expected result is no cart/checkout type errors.

### Task 9: Verification

**Files:**
- Check: all modified app and component files.

- [ ] Run `npx tsc --noEmit`; expected result is zero errors.
- [ ] Run `npm run build`; expected result is production build succeeds.
- [ ] Run `npm run lint`; expected result may still request ESLint setup if the project has not been configured.
- [ ] Manually review responsive layout by starting `npm run dev` if build passes.

