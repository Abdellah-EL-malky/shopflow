import { useState, useEffect } from 'react'
import { Package, ChevronDown, ChevronUp } from 'lucide-react'
import api from '../services/api'

const STATUS_COLORS = {
  PENDING: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  CONFIRMED: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  SHIPPED: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  DELIVERED: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  CANCELLED: 'text-red-400 bg-red-400/10 border-red-400/20',
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    api.get('/orders').then(r => setOrders(r.data.content || [])).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex items-center justify-center h-64 text-slate-500">Loading orders...</div>

  if (!orders.length) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <Package size={48} className="text-slate-700 mx-auto mb-4" />
      <h2 className="text-xl font-semibold text-slate-300 mb-2">No orders yet</h2>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-8">My Orders</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <button onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              className="w-full flex items-center justify-between p-5 hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <p className="font-mono text-sm font-medium text-white">{order.orderNumber}</p>
                  <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border \${STATUS_COLORS[order.status]}`}>{order.status}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-emerald-400">€{order.totalAmount.toFixed(2)}</span>
                {expanded === order.id ? <ChevronUp size={16} className="text-slate-500"/> : <ChevronDown size={16} className="text-slate-500"/>}
              </div>
            </button>
            {expanded === order.id && (
              <div className="border-t border-slate-800 p-5 space-y-2">
                <p className="text-xs text-slate-500 mb-3">📦 {order.shippingAddress}</p>
                {order.items.map(i => (
                  <div key={i.id} className="flex justify-between text-sm">
                    <span className="text-slate-400">{i.productName} × {i.quantity}</span>
                    <span className="text-white">€{i.subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

