# ShopVibe - Premium E-Commerce Store

A modern, full-featured e-commerce web application built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Product Catalog** - Beautiful product grid with filters and sorting
- **Product Details** - Image gallery, features, related products
- **Shopping Cart** - Slide-out drawer with quantity controls
- **Wishlist** - Save favorite products
- **Checkout Flow** - Multi-step checkout with order summary
- **Responsive Design** - Mobile-first, works on all devices
- **Animations** - Smooth transitions with Framer Motion
- **State Management** - Zustand with localStorage persistence

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State:** Zustand
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Notifications:** React Hot Toast

## Getting Started

```bash
# Clone repository
git clone https://github.com/KHADIJALAH/ecommerce-store.git
cd ecommerce-store

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── page.tsx           # Homepage
│   ├── shop/              # Shop page with filters
│   ├── product/[slug]/    # Product details
│   └── checkout/          # Checkout flow
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── products/          # ProductCard
│   └── cart/              # CartDrawer
├── data/                  # Mock products
├── store/                 # Zustand stores
├── types/                 # TypeScript types
└── lib/                   # Utilities
```

## Screenshots

### Homepage
- Hero section with CTA
- Featured products carousel
- Categories grid
- New arrivals section

### Shop Page
- Product grid with filters
- Category & price filtering
- Sort by price, popularity, newest

### Product Page
- Image gallery
- Product details & features
- Quantity selector
- Add to cart/wishlist

### Cart & Checkout
- Slide-out cart drawer
- Multi-step checkout
- Order confirmation

## Author

**Khadija** - Full Stack Developer

## License

MIT
