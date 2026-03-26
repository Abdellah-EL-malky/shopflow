import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from './authStore'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(false)

  const fetchCart = async () => {
    if (!user) return
    try { const { data } = await api.get('/cart'); setCart(data) } catch {}
  }

  useEffect(() => { fetchCart() }, [user])

  const addItem = async (productId, quantity = 1) => {
    const { data } = await api.post('/cart/items', { productId, quantity })
    setCart(data); return data
  }

  const updateItem = async (itemId, quantity) => {
    const { data } = await api.put(`/cart/items/\${itemId}`, { quantity })
    setCart(data)
  }

  const removeItem = async (itemId) => {
    const { data } = await api.delete(`/cart/items/\${itemId}`)
    setCart(data)
  }

  const clearCart = async () => {
    await api.delete('/cart'); setCart({ items: [], total: 0 })
  }

  return (
    <CartContext.Provider value={{ cart, loading, fetchCart, addItem, updateItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

