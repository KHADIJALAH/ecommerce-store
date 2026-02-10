'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiTruck, FiShield, FiRefreshCw, FiHeadphones, FiHeart, FiGlobe } from 'react-icons/fi'

const values = [
  { icon: FiHeart, title: 'Quality First', desc: 'We curate only the finest products from trusted brands worldwide.' },
  { icon: FiGlobe, title: 'Global Reach', desc: 'Shipping to over 100 countries with fast, reliable delivery.' },
  { icon: FiShield, title: 'Secure Shopping', desc: 'Your data is protected with enterprise-grade security.' },
  { icon: FiHeadphones, title: '24/7 Support', desc: 'Our team is always here to help with any questions.' },
  { icon: FiTruck, title: 'Fast Delivery', desc: 'Free shipping on orders over $50 with express options.' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '30-day hassle-free return policy on all products.' },
]

const stats = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '1000+', label: 'Products' },
  { value: '100+', label: 'Brands' },
  { value: '4.9', label: 'Average Rating' },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-6">
                Our Story
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                We Make Shopping
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"> Extraordinary</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                ShopVibe was founded with a simple mission: make premium products accessible to everyone.
                We believe great design and quality shouldn&apos;t come with a hefty price tag.
              </p>
              <Link href="/shop" className="btn-primary inline-block">
                Explore Products
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full blur-3xl opacity-20" />
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600"
                  alt="About ShopVibe"
                  fill
                  className="object-cover rounded-3xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-gray-500 mt-2 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose ShopVibe?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We&apos;re committed to providing the best shopping experience possible
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Start Shopping?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers and discover amazing products at unbeatable prices.
          </p>
          <Link href="/shop" className="inline-block px-8 py-4 bg-white text-primary-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  )
}
