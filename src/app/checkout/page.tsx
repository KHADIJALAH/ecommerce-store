'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowLeft, FiLock, FiCheck, FiCreditCard } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useCartStore } from '@/store/cart-store'
import { formatPrice } from '@/lib/utils'

export default function CheckoutPage() {
  const { items, getTotalPrice, getSavings, clearCart } = useCartStore()
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const subtotal = getTotalPrice()
  const savings = getSavings()
  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
      return
    }

    setIsProcessing(true)
    await new Promise(r => setTimeout(r, 2500))
    setIsProcessing(false)
    setIsComplete(true)
    clearCart()
  }

  if (items.length === 0 && !isComplete) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/shop" className="btn-primary inline-block">Continue Shopping</Link>
      </div>
    )
  }

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg mx-auto px-4 py-20 text-center"
      >
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiCheck className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-2">Thank you for your purchase.</p>
        <p className="text-gray-600 mb-8">Confirmation sent to <strong>{formData.email}</strong></p>
        <p className="text-sm text-gray-500 mb-8">
          Order #{Math.random().toString(36).substring(2, 10).toUpperCase()}
        </p>
        <Link href="/shop" className="btn-primary inline-block">Continue Shopping</Link>
      </motion.div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Link href="/cart" className="inline-flex items-center text-gray-600 hover:text-primary-600 mb-8">
        <FiArrowLeft className="mr-2" /> Back to Cart
      </Link>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-12">
        {['Shipping', 'Payment', 'Review'].map((label, index) => (
          <div key={label} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
              step > index + 1 ? 'bg-green-500 text-white' :
              step === index + 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {step > index + 1 ? <FiCheck /> : index + 1}
            </div>
            <span className={`ml-2 font-medium ${step === index + 1 ? 'text-gray-900' : 'text-gray-500'}`}>
              {label}
            </span>
            {index < 2 && <div className={`w-20 h-1 mx-4 ${step > index + 1 ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div>
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First name"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="text"
                    placeholder="Last name"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="text"
                    placeholder="Postal code"
                    required
                    value={formData.postalCode}
                    onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <div className="relative">
                  <FiCreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Card number"
                    required
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    required
                    value={formData.expiry}
                    onChange={(e) => setFormData({...formData, expiry: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    required
                    value={formData.cvv}
                    onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                    className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiLock /> Your payment info is secure
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-2xl font-bold mb-6">Review Order</h2>
                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Shipping to:</h3>
                    <p className="text-gray-600">{formData.firstName} {formData.lastName}</p>
                    <p className="text-gray-600">{formData.address}</p>
                    <p className="text-gray-600">{formData.city}, {formData.postalCode}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Payment:</h3>
                    <p className="text-gray-600">Card ending in {formData.cardNumber.slice(-4)}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <button type="button" onClick={() => setStep(step - 1)} className="btn-secondary flex-1">
                  Back
                </button>
              )}
              <button type="submit" disabled={isProcessing} className="btn-primary flex-1">
                {isProcessing ? 'Processing...' : step === 3 ? `Pay ${formatPrice(total)}` : 'Continue'}
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-gray-700 text-white text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-gray-500 text-sm">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Savings</span>
                    <span>-{formatPrice(savings)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold border-t pt-3">
                  <span>Total</span>
                  <span className="text-primary-600">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
