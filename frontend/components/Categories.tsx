'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Smartphone, Laptop, Headphones, Shirt, Watch, Camera } from 'lucide-react'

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

export default function Categories() {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Explore our wide range of product categories and find exactly what you're looking for
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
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
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        →
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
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
            href="/categories"
            className="btn btn-outline btn-lg"
          >
            View All Categories
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
