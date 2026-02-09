export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: string
  brand: string
  rating: number
  reviews: number
  stock: number
  features: string[]
  isNew?: boolean
  isFeatured?: boolean
  discount?: number
}

export interface CartItem extends Product {
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
  count: number
}

export interface Review {
  id: string
  user: string
  avatar: string
  rating: number
  comment: string
  date: string
  helpful: number
}

export interface WishlistItem {
  productId: string
  addedAt: string
}

export interface FilterState {
  category: string
  priceRange: [number, number]
  brands: string[]
  rating: number
  sortBy: 'newest' | 'price-low' | 'price-high' | 'popular'
}
