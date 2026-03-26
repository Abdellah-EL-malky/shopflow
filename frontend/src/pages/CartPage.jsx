import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '../store/cartStore'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { cart, updateItem, removeItem } = useCart()

  const handleRemove = async (id) => {
    try { await removeItem(id) } catch { toast.error('Failed to remove') }
  }

  if (!cart?.items?.length) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <ShoppingBag size={48} className="text-slate-700 mx-auto mb-4" />
      <h2 className="text-xl font-semibold text-slate-300 mb-2">Your cart is empty</h2>
      <Link to="/shop" className="text-emerald-400 hover:underline">Browse products</Link>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-8">Shopping Cart</h1>
      <div className="space-y-4 mb-8">
        {cart.items.map(item => (
          <div key={item.id} className="flex items-center gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-800 shrink-0">
              {item.productImage ? <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white truncate">{item.productName}</p>
              <p className="text-sm text-emerald-400">€{item.unitPrice.toFixed(2)}</p>
            </div>
            <div className="flex items-center border border-slate-700 rounded-lg overflow-hidden">
              <button onClick={() => updateItem(item.id, item.quantity-1)} className="px-2 py-1.5 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"><Minus size={14}/></button>
              <span className="px-3 py-1.5 text-white text-sm border-x border-slate-700">{item.quantity}</span>
              <button onClick={() => updateItem(item.id, item.quantity+1)} className="px-2 py-1.5 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"><Plus size={14}/></button>
            </div>
            <p className="text-white font-semibold w-20 text-right">€{item.subtotal.toFixed(2)}</p>
            <button onClick={() => handleRemove(item.id)} className="text-slate-600 hover:text-red-400 transition-colors p-1">
              <Trash2 size={16}/>
            </button>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex justify-between text-lg font-bold text-white mb-6">
          <span>Total</span>
          <span className="text-emerald-400">€{cart.total?.toFixed(2)}</span>
        </div>
        <Link to="/checkout" className="block w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  )
}

