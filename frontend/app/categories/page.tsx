'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Smartphone, Laptop, Headphones, Shirt, Watch, Camera, ArrowRight } from 'lucide-react'
import { Product } from '@/types'
import { api } from '@/lib/api'
import ProductCard from '@/components/ProductCard'

const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Latest gadgets and devices',
    icon: Smartphone,
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
    href: '/products?category=Electronics'
  },
  {
    id: 'computers',
    name: 'Computers',
    description: 'Laptops, desktops & accessories',
    icon: Laptop,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    href: '/products?category=Electronics&brand=Apple'
  },
  {
    id: 'audio',
    name: 'Audio',
    description: 'Headphones & speakers',
    icon: Headphones,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop',
    href: '/products?category=Electronics&brand=Sony'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    description: 'Clothing & accessories',
    icon: Shirt,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    href: '/products?category=Fashion'
  },
  {
    id: 'watches',
    name: 'Watches',
    description: 'Smart & luxury watches',
    icon: Watch,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    href: '/products?category=Electronics&brand=Apple'
  },
  {
    id: 'cameras',
    name: 'Cameras',
    description: 'Photography equipment',
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop',
    href: '/products?category=Electronics'
  }
]

export default function CategoriesPage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products?limit=8&sortBy=rating&sortOrder=desc')
      setFeaturedProducts(response.data.data.products)
    } catch (error) {
      console.error('Error fetching featured products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">
            Shop by Category
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Explore our wide range of product categories and find exactly what you're looking for. 
            From the latest electronics to stylish fashion, we have everything you need.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={category.href}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    
                    {/* Icon */}
                    <div className="absolute top-4 right-4 p-3 bg-white/90 rounded-full">
                      <category.icon className="text-secondary-700" size={24} />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-secondary-600 mb-4">
                      {category.description}
                    </p>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center text-primary-600 font-medium group-hover:text-primary-700"
                    >
                      Shop Now
                      <ArrowRight size={16} className="ml-2" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-secondary-600">
              Discover our handpicked selection of top-rated products
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-secondary-200 h-64 rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="bg-secondary-200 h-4 rounded w-3/4"></div>
                    <div className="bg-secondary-200 h-4 rounded w-1/2"></div>
                    <div className="bg-secondary-200 h-6 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="btn btn-primary btn-lg group"
            >
              View All Products
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Use our advanced search and filtering tools to find exactly what you need, 
            or browse our complete product catalog.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/search"
              className="btn bg-white text-primary-600 hover:bg-primary-50 btn-lg"
            >
              Advanced Search
            </Link>
            <Link
              href="/products"
              className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 btn-lg"
            >
              Browse All Products
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
