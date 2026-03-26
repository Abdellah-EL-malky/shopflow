import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { useCart } from '../../store/cartStore'
import { useAuth } from '../../store/authStore'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { user } = useAuth()

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Please login to add items'); return }
    try { await addItem(product.id, 1); toast.success('Added to cart!') }
    catch { toast.error('Failed to add item') }
  }

  return (
    <Link to={`/product/${product.id}`} className="group block bg-slate-900 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-all duration-200 overflow-hidden">
      <div className="aspect-square overflow-hidden bg-slate-800">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600 text-4xl">📦</div>
        )}
      </div>
      <div className="p-4">
        <span className="text-xs text-emerald-400 font-medium uppercase tracking-wide">{product.categoryName}</span>
        <h3 className="mt-1 text-sm font-semibold text-slate-100 line-clamp-2 group-hover:text-emerald-400 transition-colors">{product.name}</h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-white">€{product.price.toFixed(2)}</span>
          <button onClick={handleAdd}
            className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
            disabled={product.stock === 0}>
            <ShoppingCart size={16} />
          </button>
        </div>
        {product.stock < 5 && product.stock > 0 && (
          <p className="mt-1 text-xs text-amber-400">Only {product.stock} left</p>
        )}
        {product.stock === 0 && <p className="mt-1 text-xs text-red-400">Out of stock</p>}
      </div>
    </Link>
  )
}

