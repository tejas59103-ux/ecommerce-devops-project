'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, ChevronDown } from 'lucide-react'

interface ProductFiltersProps {
  filters: {
    categories: string[]
    brands: string[]
    priceRange: { min: number; max: number }
  } | null
  currentFilters: {
    category: string
    brand: string
    minPrice: string
    maxPrice: string
  }
  onFiltersChange: (filters: Record<string, string>) => void
}

export default function ProductFilters({ filters, currentFilters, onFiltersChange }: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brand: true,
    price: true,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleFilterChange = (key: string, value: string) => {
    onFiltersChange({ [key]: value })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
    })
  }

  const hasActiveFilters = Object.values(currentFilters).some(value => value !== '')

  if (!filters) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
          <div className="h-4 bg-secondary-200 rounded w-1/2"></div>
          <div className="h-4 bg-secondary-200 rounded w-2/3"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-secondary-900">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <button
            onClick={() => toggleSection('category')}
            className="flex items-center justify-between w-full text-left font-medium text-secondary-900 mb-3"
          >
            Category
            <ChevronDown
              size={16}
              className={`transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
            />
          </button>
          
          {expandedSections.category && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              {filters.categories.map((category) => (
                <label key={category} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={currentFilters.category === category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-secondary-700">{category}</span>
                </label>
              ))}
            </motion.div>
          )}
        </div>

        {/* Brand Filter */}
        <div>
          <button
            onClick={() => toggleSection('brand')}
            className="flex items-center justify-between w-full text-left font-medium text-secondary-900 mb-3"
          >
            Brand
            <ChevronDown
              size={16}
              className={`transition-transform ${expandedSections.brand ? 'rotate-180' : ''}`}
            />
          </button>
          
          {expandedSections.brand && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              {filters.brands.map((brand) => (
                <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="brand"
                    value={brand}
                    checked={currentFilters.brand === brand}
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-secondary-700">{brand}</span>
                </label>
              ))}
            </motion.div>
          )}
        </div>

        {/* Price Filter */}
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="flex items-center justify-between w-full text-left font-medium text-secondary-900 mb-3"
          >
            Price Range
            <ChevronDown
              size={16}
              className={`transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
            />
          </button>
          
          {expandedSections.price && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={currentFilters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="flex-1 input py-2 text-sm"
                  min={filters.priceRange.min}
                  max={filters.priceRange.max}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={currentFilters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="flex-1 input py-2 text-sm"
                  min={filters.priceRange.min}
                  max={filters.priceRange.max}
                />
              </div>
              <div className="text-xs text-secondary-500">
                Range: ${filters.priceRange.min} - ${filters.priceRange.max}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="mt-6 pt-6 border-t">
          <h4 className="text-sm font-medium text-secondary-900 mb-3">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            {currentFilters.category && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Category: {currentFilters.category}
                <button
                  onClick={() => handleFilterChange('category', '')}
                  className="ml-2 hover:text-primary-600"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {currentFilters.brand && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Brand: {currentFilters.brand}
                <button
                  onClick={() => handleFilterChange('brand', '')}
                  className="ml-2 hover:text-primary-600"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {(currentFilters.minPrice || currentFilters.maxPrice) && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Price: ${currentFilters.minPrice || filters.priceRange.min} - ${currentFilters.maxPrice || filters.priceRange.max}
                <button
                  onClick={() => {
                    handleFilterChange('minPrice', '')
                    handleFilterChange('maxPrice', '')
                  }}
                  className="ml-2 hover:text-primary-600"
                >
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
