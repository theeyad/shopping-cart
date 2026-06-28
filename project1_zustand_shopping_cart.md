# Project 1 — Zustand Shopping Cart

## Purpose

This project exists for one reason: to force you to encounter every core Zustand concept
in a real UI context. The shopping cart domain is chosen because it naturally requires
shared state across distant, unrelated components — which is exactly the problem Zustand solves.

---

## Zustand Concepts You Must Cover

| Concept | Where You'll Use It |
|---|---|
| Creating a store with `create()` | Cart store, Wishlist store |
| Actions inside the store | addItem, removeItem, updateQuantity, clearCart |
| Subscribing to a slice (not the whole store) | Navbar reads only item count |
| Derived/computed state | Total price, total item count |
| `persist` middleware | Cart survives page refresh |
| Multiple stores | Cart store + UI store (separate concerns) |
| `useShallow` for object subscriptions | Prevent unnecessary re-renders |
| Resetting state | Clear cart action |

If you finish without hitting all 8 of these, the project is incomplete.

---

## Tech Stack

- React (Vite)
- Zustand
- React Router DOM (3 pages minimum)
- TailwindCSS (for speed — don't waste time on CSS)
- No backend. Use hardcoded product data or a free mock API (fakestoreapi.com)

---

## Pages

### 1. Product Listing Page `/`
Displays all products. Each product has:
- Image
- Name
- Price
- "Add to Cart" button (shows "Added" state if already in cart)
- "Add to Wishlist" icon

### 2. Cart Page `/cart`
Displays cart items. Each item has:
- Image + Name
- Quantity controls (+ / -)
- Remove button
- Line total (price × quantity)
- Cart summary: subtotal, item count, "Checkout" button (no real checkout needed)
- "Clear Cart" button

### 3. Wishlist Page `/wishlist`
Displays wishlist items. Each item has:
- Image + Name + Price
- "Move to Cart" button
- "Remove from Wishlist" button

---

## Component Tree

```
App
├── Navbar                        ← reads cartCount, wishlistCount from stores
├── Routes
│   ├── ProductListingPage
│   │   └── ProductCard[]         ← reads isInCart, isInWishlist per product
│   ├── CartPage
│   │   ├── CartItem[]            ← reads/writes cart store
│   │   └── CartSummary           ← reads totalPrice, totalItems
│   └── WishlistPage
│       └── WishlistItem[]        ← reads wishlist store, writes cart store
```

---

## Store Design

### Store 1 — Cart Store

```js
// What the store holds
{
  items: [
    { id: 1, name: "...", price: 29.99, image: "...", quantity: 2 }
  ],

  // Actions
  addItem: (product) => void,
  removeItem: (id) => void,
  updateQuantity: (id, quantity) => void,
  clearCart: () => void,

  // Derived (computed inside store)
  getTotalPrice: () => number,
  getTotalItems: () => number,
  isInCart: (id) => boolean,
}
```

**Rules:**
- If `addItem` is called with an item already in cart → increment quantity, don't duplicate
- If `updateQuantity` is called with 0 → remove the item
- `getTotalPrice` and `getTotalItems` are getter functions defined inside the store, not separate state fields

**Middleware:**
- Wrap store with `persist` middleware → saves to `localStorage` under key `cart-storage`

---

### Store 2 — Wishlist Store

```js
{
  items: [
    { id: 1, name: "...", price: 29.99, image: "..." }
  ],

  addToWishlist: (product) => void,
  removeFromWishlist: (id) => void,
  isInWishlist: (id) => boolean,
}
```

**No persist needed here** — this is intentional so you see the difference in behavior.

---

### Store 3 — UI Store

```js
{
  isCartDrawerOpen: boolean,
  openCartDrawer: () => void,
  closeCartDrawer: () => void,
  notification: string | null,   // e.g. "Item added to cart"
  setNotification: (msg) => void,
  clearNotification: () => void,
}
```

This store exists to teach you that **not all stores are data stores**. UI state belongs in a separate store, not mixed into your cart store.

---

## Features — Full List

### Navbar
- [ ] Shows live cart item count (badge) — updates instantly when items are added anywhere
- [ ] Shows live wishlist item count (badge)
- [ ] Cart icon opens Cart Drawer (slide-in panel from the right)
- [ ] Navbar reads only `getTotalItems()` from cart store — not the full items array

### Product Listing Page
- [ ] Displays 12–20 products (from fakestoreapi.com or hardcoded)
- [ ] "Add to Cart" button changes to "In Cart ✓" if product is already in cart
- [ ] "Add to Cart" triggers a toast/notification: "Product added to cart"
- [ ] Wishlist icon toggles filled/outline based on wishlist state
- [ ] No page reload — all state updates are instant and reactive

### Cart Page
- [ ] Lists all cart items
- [ ] Quantity "+" increases quantity
- [ ] Quantity "−" decreases quantity; at 1, one more click removes the item
- [ ] "Remove" button removes the item
- [ ] Line total updates live as quantity changes
- [ ] Subtotal in CartSummary updates live
- [ ] "Clear Cart" removes all items and shows empty state
- [ ] Empty cart state: message + link back to products

### Cart Drawer
- [ ] Opens from Navbar cart icon
- [ ] Shows live cart contents (same store, different component)
- [ ] "View Full Cart" button navigates to `/cart`
- [ ] Closes on overlay click or close button
- [ ] This is the most important UI piece — it proves two components
      (Navbar + CartDrawer) can share the same store without prop drilling

### Wishlist Page
- [ ] Lists all wishlist items
- [ ] "Move to Cart" adds item to cart AND removes from wishlist in one action
- [ ] "Remove" removes from wishlist only
- [ ] Empty wishlist state

### Persistence
- [ ] Add 3 items to cart → refresh page → items are still there (localStorage persist)
- [ ] Wishlist does NOT persist → refresh page → wishlist is empty
- [ ] This contrast is intentional — understand why you'd persist some stores and not others

---

## Slice Subscription Rule — Critical

In the Navbar, you must subscribe to only the count, not the whole store:

```js
// WRONG — re-renders Navbar on every cart change
const items = useCartStore((state) => state.items)
const count = items.length

// CORRECT — Navbar only re-renders when count changes
const count = useCartStore((state) => state.getTotalItems())
```

Implement both approaches, observe the re-render difference using React DevTools, then fix it.
This is the single most important concept in the project.

---

## Folder Structure

```
src/
├── stores/
│   ├── useCartStore.js
│   ├── useWishlistStore.js
│   └── useUIStore.js
├── pages/
│   ├── ProductListingPage.jsx
│   ├── CartPage.jsx
│   └── WishlistPage.jsx
├── components/
│   ├── Navbar.jsx
│   ├── CartDrawer.jsx
│   ├── ProductCard.jsx
│   ├── CartItem.jsx
│   ├── CartSummary.jsx
│   └── WishlistItem.jsx
├── data/
│   └── products.js            ← hardcoded fallback data
├── App.jsx
└── main.jsx
```

---

## Completion Checklist

You are done when you can answer YES to all of these:

- [ ] Can you explain why `getTotalItems()` is a function in the store instead of a computed field?
- [ ] Can you explain what `persist` middleware does and where the data goes?
- [ ] Can you explain why UI state (drawer open/close) is in a separate store?
- [ ] Can you show two completely unrelated components reacting to the same store change?
- [ ] Can you explain the difference between subscribing to a slice vs the whole store?
- [ ] Did you intentionally use `useShallow` at least once and understand when it's needed?
- [ ] Does the Cart Drawer work without any props passed to it from Navbar?
- [ ] Does cart state survive a page refresh while wishlist state does not?

---

## What Not to Build

- No authentication
- No real payment/checkout
- No backend or API calls
- No search or filtering (that belongs in a TanStack project)
- No animations beyond basic CSS transitions

Keep the scope tight. The goal is Zustand mastery, not a full e-commerce platform.

---

## Estimated Time

| Phase | Time |
|---|---|
| Setup + folder structure + product data | 1–2 hours |
| Cart Store + basic cart page | 2–3 hours |
| Wishlist Store + wishlist page | 1–2 hours |
| UI Store + Cart Drawer | 2–3 hours |
| Navbar integration + slice subscriptions | 1–2 hours |
| Persist middleware + testing | 1 hour |
| Polish + completing checklist | 1–2 hours |
| **Total** | **9–15 hours** |

Do not rush this. The re-render behavior and slice subscription part alone deserves 2 hours of
deliberate observation and experimentation.
