import React, { createContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tg_cart')) || [] } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('tg_cart', JSON.stringify(cart))
  }, [cart])

  const addItem = (product, qty = 1) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id)
      if (exists) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p)
      }
      return [...prev, { ...product, qty }]
    })
  }

  const removeItem = id => setCart(prev => prev.filter(p => p.id !== id))
  const clear = () => setCart([])
  const total = cart.reduce((s, p) => s + p.price * p.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clear, total }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
