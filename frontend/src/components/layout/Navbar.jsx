import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, LogOut, Shield, Package } from 'lucide-react'
import { useAuth } from '../../store/authStore'
import { useCart } from '../../store/cartStore'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const navigate = useNavigate()
  const itemCount = cart?.items?.reduce((s, i) => s + i.quantity, 0) || 0

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-emerald-400 tracking-tight">
          Shop<span className="text-white">Flow</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          {user && <Link to="/orders" className="hover:text-white transition-colors flex items-center gap-1"><Package size={14}/> Orders</Link>}
          {user?.role === 'ADMIN' && <Link to="/admin" className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-emerald-500"><Shield size={14}/> Admin</Link>}
        </div>
        <div className="flex items-center gap-3">
          {user && (
            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-slate-800 transition-colors">
              <ShoppingCart size={20} className="text-slate-300" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400 hidden sm:block">{user.firstName}</span>
              <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-red-400">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm text-slate-400 hover:text-white transition-colors px-3 py-1.5">Login</Link>
              <Link to="/register" className="text-sm bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg transition-colors font-medium">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

