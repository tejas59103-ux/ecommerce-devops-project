'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { Product, CartItem } from '@/types'
import toast from 'react-hot-toast'

interface CartContextType {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  isInCart: (productId: string) => boolean
  getItemQuantity: (productId: string) => number
  debugCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [lastAction, setLastAction] = useState<{ action: string; productId: string; timestamp: number } | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem('cart')
        console.log('Loading cart from localStorage:', savedCart)
        
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart)
          console.log('Parsed cart:', parsedCart)
          
          // Validate that the cart data is in the correct format
          if (Array.isArray(parsedCart)) {
            setItems(parsedCart)
            console.log('Cart loaded successfully with', parsedCart.length, 'items')
          } else {
            console.warn('Cart data is not an array, clearing localStorage')
            localStorage.removeItem('cart')
          }
        } else {
          console.log('No saved cart found in localStorage')
        }
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
        // Clear corrupted cart data
        localStorage.removeItem('cart')
      } finally {
        setIsInitialized(true)
      }
    }

    loadCart()
  }, [])

  // Save cart to localStorage whenever items change (but only after initialization)
  useEffect(() => {
    if (isInitialized) {
      try {
        const cartData = JSON.stringify(items)
        localStorage.setItem('cart', cartData)
        console.log('Cart saved to localStorage:', items.length, 'items')
      } catch (error) {
        console.error('Error saving cart to localStorage:', error)
      }
    }
  }, [items, isInitialized])

  // Debounce function to prevent duplicate actions
  const isDuplicateAction = (action: string, productId: string) => {
    const now = Date.now()
    if (lastAction && 
        lastAction.action === action && 
        lastAction.productId === productId && 
        now - lastAction.timestamp < 500) {
      return true
    }
    setLastAction({ action, productId, timestamp: now })
    return false
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

  const addItem = (product: Product, quantity: number = 1) => {
    // Prevent duplicate actions
    if (isDuplicateAction('add', product.id)) {
      return
    }

    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id)
      
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity
        if (newQuantity > product.stock) {
          toast.error(`Only ${product.stock} items available in stock`, { id: `stock-error-${product.id}` })
          return prevItems
        }
        
        // Don't show toast for quantity updates - let the cart page handle it
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: newQuantity }
            : item
        )
      } else {
        if (quantity > product.stock) {
          toast.error(`Only ${product.stock} items available in stock`, { id: `stock-error-${product.id}` })
          return prevItems
        }
        
        toast.success(`Added ${product.name} to cart`, { id: `add-${product.id}` })
        return [...prevItems, { product, quantity }]
      }
    })
  }

  const removeItem = (productId: string) => {
    setItems(prevItems => {
      const item = prevItems.find(item => item.product.id === productId)
      if (item) {
        toast.success(`Removed ${item.product.name} from cart`, { id: `remove-${productId}` })
      }
      return prevItems.filter(item => item.product.id !== productId)
    })
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      // Remove item without showing toast (toast will be shown by removeItem)
      setItems(prevItems => prevItems.filter(item => item.product.id !== productId))
      return
    }

    setItems(prevItems => {
      const item = prevItems.find(item => item.product.id === productId)
      if (item && quantity > item.product.stock) {
        toast.error(`Only ${item.product.stock} items available in stock`, { id: `stock-error-${productId}` })
        return prevItems
      }

      return prevItems.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    })
  }

  const clearCart = () => {
    setItems([])
    localStorage.removeItem('cart')
    toast.success('Cart cleared', { id: 'clear-cart' })
  }

  // Debug function to check cart state
  const debugCart = () => {
    console.log('Current cart items:', items)
    console.log('localStorage cart:', localStorage.getItem('cart'))
    console.log('Cart initialized:', isInitialized)
  }

  const isInCart = (productId: string) => {
    return items.some(item => item.product.id === productId)
  }

  const getItemQuantity = (productId: string) => {
    const item = items.find(item => item.product.id === productId)
    return item ? item.quantity : 0
  }

  const value = {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
    debugCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
