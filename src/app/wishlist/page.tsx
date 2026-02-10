'use client'

import Link from 'next/link'
import { FiHeart } from 'react-icons/fi'
import { motion } from 'framer-motion'
import ProductCard from '@/components/products/ProductCard'
import { products } from '@/data/products'
import { useWishlistStore } from '@/store/wishlist-store'
import { useHydration } from '@/hooks/useHydration'

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore()
  const hydrated = useHydration()

  const wishlistProducts = hydrated
    ? products.filter((p) => items.includes(p.id))
    : []

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p className="text-gray-600 mt-1">
            {hydrated ? `${wishlistProducts.length} items saved` : 'Loading...'}
          </p>
        </div>
        {wishlistProducts.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-sm text-red-500 hover:text-red-600 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto" />
        </div>
      ) : wishlistProducts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <FiHeart className="mx-auto text-gray-300 mb-6" size={80} />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Save your favorite products to your wishlist and come back to them anytime.
          </p>
          <Link href="/shop" className="btn-primary inline-block">
            Browse Products
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}
