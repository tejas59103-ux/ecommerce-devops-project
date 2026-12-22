'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/contexts/CartContext'
import ProductCard from './ProductCard'

interface FeaturedProductsProps {
  products: Product[]
  loading: boolean
}

export default function FeaturedProducts({ products, loading }: FeaturedProductsProps) {
  const { addItem } = useCart()

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium products
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium products that our customers love
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="btn btn-primary btn-lg group"
          >
            View All Products
            <motion.div
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              →
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
