'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { Product } from '@/types'
import { api } from '@/lib/api'

interface SearchBarProps {
  onClose: () => void
}

export default function SearchBar({ onClose }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const searchProducts = async () => {
      if (query.length < 2) {
        setResults([])
        return
      }

      setLoading(true)
      try {
        const response = await api.get(`/products/search/${encodeURIComponent(query)}?limit=5`)
        setResults(response.data.data)
      } catch (error) {
        console.error('Search error:', error)
        setResults([])
      } finally {
        setLoading(false)
      }
    }

    const debounceTimer = setTimeout(searchProducts, 300)
    return () => clearTimeout(debounceTimer)
  }, [query])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
      onClose()
    }
  }

  const handleProductClick = (productId: string) => {
    router.push(`/products/${productId}`)
    onClose()
  }

  const handleViewAllResults = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
      onClose()
    }
  }

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-12 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400 hover:text-secondary-600"
          >
            <X size={20} />
          </button>
        </div>
      </form>

      {/* Search Results */}
      {query.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 mt-2 bg-white border border-secondary-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
        >
          {loading ? (
            <div className="p-4 text-center text-secondary-500">
              <div className="loading-spinner mx-auto"></div>
              <p className="mt-2">Searching...</p>
            </div>
          ) : results.length > 0 ? (
            <div className="py-2">
              {results.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ backgroundColor: '#f8fafc' }}
                  onClick={() => handleProductClick(product.id)}
                  className="flex items-center p-3 cursor-pointer hover:bg-secondary-50"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-md mr-3"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-secondary-900">{product.name}</h4>
                    <p className="text-sm text-secondary-500">{product.brand}</p>
                    <p className="text-sm font-semibold text-primary-600">${product.price}</p>
                  </div>
                </motion.div>
              ))}
              <div className="border-t p-3">
                <button
                  onClick={handleViewAllResults}
                  className="w-full text-center text-primary-600 hover:text-primary-700 font-medium"
                >
                  View all results for "{query}"
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center text-secondary-500">
              No products found for "{query}"
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
