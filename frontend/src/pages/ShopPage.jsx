import { useState, useEffect } from 'react'
import { Filter } from 'lucide-react'
import api from '../services/api'
import ProductCard from '../components/shop/ProductCard'
import SearchBar from '../components/shop/SearchBar'

export default function ShopPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [catId, setCatId] = useState(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => { api.get('/categories').then(r => setCategories(r.data)) }, [])

  useEffect(() => {
    setLoading(true)
    const params = { page, size: 12 }
    if (catId) params.categoryId = catId
    if (search) params.search = search
    api.get('/products', { params }).then(r => {
      setProducts(r.data.content)
      setTotalPages(r.data.totalPages)
    }).finally(() => setLoading(false))
  }, [page, catId, search])

  const handleSearch = (val) => { setSearch(val); setPage(0) }
  const handleCat = (id) => { setCatId(id); setPage(0) }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <aside className="w-full md:w-52 shrink-0">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Filter size={12}/> Categories
          </h3>
          <div className="flex flex-wrap md:flex-col gap-2">
            <button onClick={() => handleCat(null)}
              className={`text-sm px-3 py-2 rounded-lg transition-colors text-left \${!catId ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'}`}>
              All Products
            </button>
            {categories.map(c => (
              <button key={c.id} onClick={() => handleCat(c.id)}
                className={`text-sm px-3 py-2 rounded-lg transition-colors text-left \${catId === c.id ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'}`}>
                {c.name}
              </button>
            ))}
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          <div className="mb-6"><SearchBar value={search} onChange={handleSearch} /></div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({length:8}).map((_,i) => (
                <div key={i} className="bg-slate-900 rounded-xl border border-slate-800 aspect-[3/4] animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 text-slate-500">No products found</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({length: totalPages}, (_,i) => (
                <button key={i} onClick={() => setPage(i)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors \${i === page ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-600'}`}>
                  {i+1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

