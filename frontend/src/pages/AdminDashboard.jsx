import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { BarChart3, Package, ShoppingBag, TrendingUp, Plus, Edit2, Trash2, ChevronDown } from 'lucide-react'
import api from '../services/api'
import toast from 'react-hot-toast'

function StatCard({ icon: Icon, label, value, color = 'emerald' }) {
  const colorMap = {
    emerald: 'text-emerald-400 bg-emerald-400/10',
    blue: 'text-blue-400 bg-blue-400/10',
    amber: 'text-amber-400 bg-amber-400/10',
    purple: 'text-purple-400 bg-purple-400/10'
  }
  const cls = colorMap[color] || colorMap.emerald
  const iconCls = cls.split(' ')[0]

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <div className={'w-10 h-10 rounded-lg flex items-center justify-center mb-3 ' + cls}>
        <Icon size={20} className={iconCls} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-slate-500 mt-0.5">{label}</p>
    </div>
  )
}

const STATUS_OPTS = ['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED']
const STATUS_COLORS = { PENDING:'text-amber-400', CONFIRMED:'text-blue-400', SHIPPED:'text-purple-400', DELIVERED:'text-emerald-400', CANCELLED:'text-red-400' }

function AdminOverview() {
  const [stats, setStats] = useState(null)
  useEffect(() => { api.get('/admin/stats').then(r => setStats(r.data)) }, [])
  if (!stats) return <div className="text-slate-500">Loading...</div>
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} label="Total Revenue" value={'€' + (stats.totalRevenue ? Number(stats.totalRevenue).toFixed(2) : '0.00')} color="emerald"/>
        <StatCard icon={ShoppingBag} label="Total Orders" value={stats.totalOrders} color="blue"/>
        <StatCard icon={Package} label="Pending Orders" value={stats.pendingOrders} color="amber"/>
        <StatCard icon={BarChart3} label="Total Users" value={stats.totalUsers} color="purple"/>
      </div>
    </div>
  )
}

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ name:'', description:'', price:'', stock:'', imageUrl:'', categoryId:'', active:true })
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const load = () => {
    api.get('/products', { params: { size: 100 } }).then(r => setProducts(r.data.content))
    api.get('/categories').then(r => setCategories(r.data))
  }
  useEffect(load, [])

  const save = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock), categoryId: parseInt(form.categoryId) }
      if (editing) await api.put(`/admin/products/\${editing}`, payload)
      else await api.post('/admin/products', payload)
      toast.success(editing ? 'Product updated' : 'Product created')
      setForm({ name:'', description:'', price:'', stock:'', imageUrl:'', categoryId:'', active:true })
      setEditing(null); setShowForm(false); load()
    } catch(e) { toast.error(e.response?.data?.error || 'Failed') }
  }

  const del = async (id) => {
    if (!confirm('Delete this product?')) return
    try { await api.delete(`/admin/products/\${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Failed to delete') }
  }

  const startEdit = (p) => {
    setForm({ name:p.name, description:p.description||'', price:p.price, stock:p.stock, imageUrl:p.imageUrl||'', categoryId:p.categoryId, active:p.active })
    setEditing(p.id); setShowForm(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Products ({products.length})</h2>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ name:'', description:'', price:'', stock:'', imageUrl:'', categoryId:'', active:true }) }}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16}/> Add Product
        </button>
      </div>

      {showForm && (
        <form onSubmit={save} className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6 grid md:grid-cols-2 gap-4">
          <h3 className="md:col-span-2 font-semibold text-white">{editing ? 'Edit Product' : 'New Product'}</h3>
          {[['name','Product Name'],['imageUrl','Image URL'],['description','Description'],['price','Price (€)'],['stock','Stock']].map(([k,l]) => (
            <div key={k}>
              <label className="block text-xs text-slate-400 mb-1">{l}</label>
              <input value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} required={['name','price','stock'].includes(k)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors" />
            </div>
          ))}
          <div>
            <label className="block text-xs text-slate-400 mb-1">Category</label>
            <select value={form.categoryId} onChange={e => setForm({...form, categoryId:e.target.value})} required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors">
              <option value="">Select category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors">{editing ? 'Update' : 'Create'}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null) }} className="border border-slate-700 text-slate-400 hover:text-white px-5 py-2 rounded-lg text-sm transition-colors">Cancel</button>
          </div>
        </form>
      )}

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-800">{['Product','Category','Price','Stock',''].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-800">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                <td className="px-4 py-3 text-slate-400">{p.categoryName}</td>
                <td className="px-4 py-3 text-emerald-400">€{p.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-slate-400">{p.stock}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => startEdit(p)} className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"><Edit2 size={14}/></button>
                    <button onClick={() => del(p.id)} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function AdminOrders() {
  const [orders, setOrders] = useState([])
  useEffect(() => { api.get('/admin/orders').then(r => setOrders(r.data)) }, [])

  const updateStatus = async (id, newStatus, currentStatus) => {
  // Ne rien faire si statut identique
  if (newStatus === currentStatus) return

  try {
    const { data } = await api.patch('/admin/orders/' + id + '/status', { status: newStatus })
    setOrders(orders.map(o => o.id === id ? data : o))
    toast.success('Status updated')
  } catch (e) {
    toast.error(e.response?.data?.error || 'Failed')
  }
}

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">All Orders ({orders.length})</h2>
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-800">{['Order','Customer','Amount','Status','Actions'].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-800">
            {orders.map(o => (
              <tr key={o.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-slate-300">{o.orderNumber}</td>
                <td className="px-4 py-3 text-slate-400">{o.userEmail}</td>
                <td className="px-4 py-3 text-emerald-400 font-semibold">€{o.totalAmount.toFixed(2)}</td>
                <td className="px-4 py-3"><span className={`font-medium \${STATUS_COLORS[o.status]}`}>{o.status}</span></td>
                <td className="px-4 py-3">
                  <select
  value={o.status}
  onChange={e => updateStatus(o.id, e.target.value, o.status)}
  className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
>
  {STATUS_OPTS.map(s => (
    <option key={s} value={s}>{s}</option>
  ))}
</select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const location = useLocation()
  const navItems = [
    { path: '/admin', label: 'Overview', icon: BarChart3 },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">Admin Panel</h1>
      <div className="flex gap-1 mb-8 bg-slate-900 border border-slate-800 rounded-xl p-1 w-fit">
        {navItems.map(({ path, label, icon: Icon }) => (
          <Link key={path} to={path}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors \${location.pathname === path ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'}`}>
            <Icon size={15}/> {label}
          </Link>
        ))}
      </div>
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
      </Routes>
    </div>
  )
}

