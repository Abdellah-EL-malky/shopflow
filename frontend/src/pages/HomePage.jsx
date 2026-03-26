import { Link } from 'react-router-dom'
import { ShoppingBag, Zap, Shield, Package } from 'lucide-react'

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-24 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full mb-6">
            <Zap size={12} /> Modern E-Commerce Platform
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Shop smarter,<br /><span className="text-emerald-400">ship faster</span>
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto">
            Curated products across electronics, clothing, books and more. Fast delivery, real-time order tracking.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/shop" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors flex items-center gap-2">
              <ShoppingBag size={18} /> Browse Shop
            </Link>
            <Link to="/register" className="border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-3.5 rounded-xl font-semibold transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-slate-900/40">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: 'Fast Delivery', desc: 'Orders confirmed instantly, shipped within 24h.' },
            { icon: Shield, title: 'Secure Checkout', desc: 'End-to-end encrypted payments, zero data leaks.' },
            { icon: Package, title: 'Live Tracking', desc: 'Real-time order status from PENDING to DELIVERED.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-emerald-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to start shopping?</h2>
        <p className="text-slate-400 mb-8">9 products across 4 categories, with more added weekly.</p>
        <Link to="/shop" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors inline-block">
          Explore All Products
        </Link>
      </section>
    </div>
  )
}

