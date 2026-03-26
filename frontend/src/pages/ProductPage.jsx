import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Package, Tag } from 'lucide-react'
import api from '../services/api'
import { useCart } from '../store/cartStore'
import { useAuth } from '../store/authStore'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { user } = useAuth()

  useEffect(() => {
    api.get(`/products/\${id}`).then(r => setProduct(r.data)).finally(() => setLoading(false))
  }, [id])

  const handleAdd = async () => {
    if (!user) { toast.error('Please login first'); return }
    try { await addItem(product.id, qty); toast.success(`\${qty}x \${product.name} added!`) }
    catch(e) { toast.error(e.response?.data?.error || 'Failed to add') }
  }

  if (loading) return <div className="flex items-center justify-center h-64 text-slate-500">Loading...</div>
  if (!product) return <div className="text-center py-16 text-slate-500">Product not found</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft size={16}/> Back to Shop
      </Link>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">📦</div>
          )}
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full mb-2">
              <Tag size={10}/> {product.categoryName}
            </span>
            <h1 className="text-2xl font-bold text-white">{product.name}</h1>
          </div>
          <p className="text-3xl font-bold text-emerald-400">€{product.price.toFixed(2)}</p>
          <p className="text-slate-400 text-sm leading-relaxed">{product.description}</p>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Package size={14}/> {product.stock > 0 ? <span className="text-emerald-400">{product.stock} in stock</span> : <span className="text-red-400">Out of stock</span>}
          </div>
          {product.stock > 0 && (
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center border border-slate-700 rounded-lg overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1,q-1))} className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">−</button>
                <span className="px-4 py-2 text-white font-medium border-x border-slate-700">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock,q+1))} className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">+</button>
              </div>
              <button onClick={handleAdd}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                <ShoppingCart size={18}/> Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

