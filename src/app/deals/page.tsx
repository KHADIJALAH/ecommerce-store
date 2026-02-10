'use client'

import { motion } from 'framer-motion'
import { FiClock, FiPercent } from 'react-icons/fi'
import ProductCard from '@/components/products/ProductCard'
import { saleProducts } from '@/data/products'

export default function DealsPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-medium mb-6">
              <FiClock /> Limited Time Offers
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Hot Deals & Discounts</h1>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              Save big on premium products. Don&apos;t miss these exclusive offers!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Products on Sale', value: `${saleProducts.length}+`, icon: FiPercent },
            { label: 'Max Discount', value: `${Math.max(...saleProducts.map(p => p.discount || 0))}%`, icon: FiPercent },
            { label: 'Limited Time', value: 'Shop Now', icon: FiClock },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">All Deals</h2>
        {saleProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">No deals available right now. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {saleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
