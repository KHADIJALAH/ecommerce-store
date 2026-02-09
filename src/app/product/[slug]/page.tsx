'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { FiHeart, FiShoppingBag, FiStar, FiMinus, FiPlus, FiTruck, FiShield, FiRefreshCw, FiCheck } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { useCartStore } from '@/store/cart-store'
import { useWishlistStore } from '@/store/wishlist-store'
import { formatPrice } from '@/lib/utils'
import ProductCard from '@/components/products/ProductCard'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const { slug } = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const product = products.find((p) => p.slug === slug)
  const { addItem } = useCartStore()
  const { toggleItem, isInWishlist } = useWishlistStore()

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link href="/shop" className="text-primary-600 mt-4 inline-block">
          Back to Shop
        </Link>
      </div>
    )
  }

  const inWishlist = isInWishlist(product.id)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addItem(product, quantity)
    toast.success(`${quantity} x ${product.name} added to cart!`)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-primary-600">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-primary-600">Shop</Link>
        <span>/</span>
        <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-primary-600">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4"
          >
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
            />
            {product.discount && (
              <span className="absolute top-4 left-4 badge-sale text-base px-3 py-1">
                -{product.discount}%
              </span>
            )}
          </motion.div>
          <div className="flex gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  selectedImage === index ? 'border-primary-500' : 'border-transparent'
                }`}
              >
                <Image src={image} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <span className="text-sm text-primary-600 font-medium">{product.brand}</span>
          <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
              <span className="ml-2 font-medium">{product.rating}</span>
            </div>
            <span className="text-gray-500">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-4xl font-bold text-primary-600">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className="text-gray-600 mb-8">{product.description}</p>

          {/* Features */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600">
                  <FiCheck className="text-green-500" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex items-center gap-3 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
              >
                <FiMinus />
              </button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
              >
                <FiPlus />
              </button>
            </div>
            <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2 flex-1 justify-center">
              <FiShoppingBag />
              Add to Cart
            </button>
            <button
              onClick={() => {
                toggleItem(product.id)
                toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!')
              }}
              className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${
                inWishlist ? 'bg-red-500 border-red-500 text-white' : 'border-gray-200 hover:border-red-500 hover:text-red-500'
              }`}
            >
              <FiHeart className={inWishlist ? 'fill-current' : ''} size={20} />
            </button>
          </div>

          {/* Stock */}
          <p className={`text-sm mb-8 ${product.stock > 10 ? 'text-green-600' : 'text-orange-600'}`}>
            {product.stock > 10 ? `In Stock (${product.stock} available)` : `Only ${product.stock} left in stock!`}
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 rounded-2xl">
            <div className="text-center">
              <FiTruck className="w-6 h-6 mx-auto mb-2 text-primary-600" />
              <p className="text-sm font-medium">Free Shipping</p>
            </div>
            <div className="text-center">
              <FiShield className="w-6 h-6 mx-auto mb-2 text-primary-600" />
              <p className="text-sm font-medium">Secure Payment</p>
            </div>
            <div className="text-center">
              <FiRefreshCw className="w-6 h-6 mx-auto mb-2 text-primary-600" />
              <p className="text-sm font-medium">Easy Returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
