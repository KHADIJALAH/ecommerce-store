'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiUser, FiPackage, FiHeart, FiSettings, FiLogOut, FiChevronRight, FiMapPin, FiCreditCard } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useWishlistStore } from '@/store/wishlist-store'
import { useCartStore } from '@/store/cart-store'
import { useHydration } from '@/hooks/useHydration'

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const { items: wishlistItems } = useWishlistStore()
  const { items: cartItems } = useCartStore()
  const hydrated = useHydration()

  const menuItems = [
    { id: 'profile', icon: FiUser, label: 'My Profile', desc: 'Manage your personal information' },
    { id: 'orders', icon: FiPackage, label: 'My Orders', desc: 'Track and manage your orders' },
    { id: 'wishlist', icon: FiHeart, label: 'Wishlist', desc: `${hydrated ? wishlistItems.length : 0} saved items`, href: '/wishlist' },
    { id: 'addresses', icon: FiMapPin, label: 'Addresses', desc: 'Manage shipping addresses' },
    { id: 'payment', icon: FiCreditCard, label: 'Payment Methods', desc: 'Manage your payment options' },
    { id: 'settings', icon: FiSettings, label: 'Settings', desc: 'Account preferences' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="space-y-4">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">KL</span>
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Khadija Lahlou</h2>
                <p className="text-sm text-gray-500">khadijadev728@gmail.com</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{hydrated ? cartItems.length : 0}</p>
                <p className="text-xs text-gray-500">In Cart</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{hydrated ? wishlistItems.length : 0}</p>
                <p className="text-xs text-gray-500">Wishlist</p>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {menuItems.map((item) => {
              const Component = item.href ? Link : 'button'
              return (
                <Component
                  key={item.id}
                  href={item.href || ''}
                  onClick={!item.href ? () => setActiveTab(item.id) : undefined}
                  className={`w-full flex items-center gap-4 p-4 text-left transition-colors border-b border-gray-50 last:border-0 ${
                    activeTab === item.id && !item.href ? 'bg-primary-50 text-primary-600' : 'hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={20} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <FiChevronRight className="text-gray-300" />
                </Component>
              )
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-2">
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" defaultValue="Khadija" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" defaultValue="Lahlou" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" defaultValue="khadijadev728@gmail.com" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input type="tel" placeholder="+212 6XX XXX XXX" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
                <button type="button" className="btn-primary">
                  Save Changes
                </button>
              </form>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">My Orders</h2>
              <div className="text-center py-12">
                <FiPackage className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-500 mb-2">No orders yet</p>
                <p className="text-gray-400 text-sm mb-6">Start shopping to see your orders here</p>
                <Link href="/shop" className="btn-primary inline-block">
                  Start Shopping
                </Link>
              </div>
            </motion.div>
          )}

          {activeTab === 'addresses' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Shipping Addresses</h2>
                <button className="btn-primary text-sm py-2">Add Address</button>
              </div>
              <div className="text-center py-12">
                <FiMapPin className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-500">No addresses saved yet</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'payment' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Payment Methods</h2>
                <button className="btn-primary text-sm py-2">Add Card</button>
              </div>
              <div className="text-center py-12">
                <FiCreditCard className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-500">No payment methods saved yet</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b">
                  <div>
                    <p className="font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive updates about orders and deals</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                  </label>
                </div>
                <div className="flex items-center justify-between py-4 border-b">
                  <div>
                    <p className="font-medium text-gray-900">Marketing Emails</p>
                    <p className="text-sm text-gray-500">Receive promotional offers and newsletters</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                  </label>
                </div>
                <div className="pt-6">
                  <button className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium">
                    <FiLogOut /> Sign Out
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
