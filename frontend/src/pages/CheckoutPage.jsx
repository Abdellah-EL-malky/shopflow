import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreditCard, MapPin, Package } from 'lucide-react'
import api from '../services/api'
import { useCart } from '../store/cartStore'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const { cart, fetchCart } = useCart()
  const navigate = useNavigate()

  const handleCheckout = async (e) => {
    e.preventDefault()
    if (!address.trim()) { toast.error('Please enter a shipping address'); return }
    setLoading(true)
    try {
      const { data } = await api.post('/orders/checkout', { shippingAddress: address, paymentMethod: 'SIMULATED' })
      await fetchCart()
      toast.success('Order placed successfully!')
      navigate(`/orders`)
    } catch(e) {
      toast.error(e.response?.data?.error || 'Checkout failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-8">Checkout</h1>
      <div className="grid gap-6">
        {/* Order Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2"><Package size={16}/> Order Summary</h2>
          <div className="space-y-2 mb-4">
            {cart?.items?.map(i => (
              <div key={i.id} className="flex justify-between text-sm">
                <span className="text-slate-400">{i.productName} × {i.quantity}</span>
                <span className="text-white">€{i.subtotal.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-4 flex justify-between font-semibold text-white">
            <span>Total</span>
            <span className="text-emerald-400">€{cart?.total?.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleCheckout} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-white flex items-center gap-2"><MapPin size={16}/> Shipping Address</h2>
          <textarea value={address} onChange={e => setAddress(e.target.value)}
            placeholder="123 Rue de la Paix, 75001 Paris, France"
            rows={3}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none" />

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex items-center gap-3">
            <CreditCard size={20} className="text-emerald-400 shrink-0"/>
            <div>
              <p className="text-sm font-medium text-white">Simulated Payment</p>
              <p className="text-xs text-slate-400">No real card required — payment is auto-approved for demo</p>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition-colors">
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  )
}

