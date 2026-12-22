import { User, Product, Order, Discount } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@ecommerce.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'john@example.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    firstName: 'John',
    lastName: 'Doe',
    role: 'customer',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    }
  }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro 16"',
    description: 'The most powerful MacBook Pro ever with M3 Max chip, 16-inch Liquid Retina XDR display, and up to 22 hours of battery life.',
    price: 2499,
    originalPrice: 2699,
    category: 'Electronics',
    brand: 'Apple',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800'
    ],
    stock: 15,
    rating: 4.8,
    reviewCount: 1247,
    features: [
      'M3 Max chip with 12-core CPU and 38-core GPU',
      '16-inch Liquid Retina XDR display',
      'Up to 22 hours battery life',
      '1080p FaceTime HD camera',
      'Six-speaker sound system'
    ],
    specifications: {
      'Processor': 'Apple M3 Max',
      'Memory': '32GB unified memory',
      'Storage': '1TB SSD',
      'Display': '16.2-inch Liquid Retina XDR',
      'Graphics': '38-core GPU',
      'Weight': '2.15 kg'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'iPhone 15 Pro',
    description: 'Titanium design. A17 Pro chip. Action Button. All-new camera system. USB-C. The most pro iPhone ever.',
    price: 999,
    originalPrice: 1099,
    category: 'Electronics',
    brand: 'Apple',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'
    ],
    stock: 50,
    rating: 4.7,
    reviewCount: 2156,
    features: [
      'Titanium design',
      'A17 Pro chip',
      'Action Button',
      '48MP Main camera',
      'USB-C connector'
    ],
    specifications: {
      'Display': '6.1-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Camera': '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
      'Storage': '128GB',
      'Battery': 'Up to 23 hours video playback',
      'Weight': '187 grams'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology. Next-level music with Edge-AI, co-developed with Sony Music Studios Tokyo.',
    price: 399,
    originalPrice: 449,
    category: 'Electronics',
    brand: 'Sony',
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'
    ],
    stock: 30,
    rating: 4.6,
    reviewCount: 892,
    features: [
      'Industry-leading noise canceling',
      '30-hour battery life',
      'Quick charge (3 min = 3 hours)',
      'Speak-to-Chat technology',
      'Multipoint connection'
    ],
    specifications: {
      'Driver': '30mm dynamic',
      'Frequency Response': '4Hz-40kHz',
      'Battery Life': '30 hours',
      'Weight': '250g',
      'Connectivity': 'Bluetooth 5.2',
      'Charging': 'USB-C'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike\'s greatest innovation with its large window and fresh array of colors.',
    price: 150,
    originalPrice: 180,
    category: 'Fashion',
    brand: 'Nike',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    stock: 100,
    rating: 4.4,
    reviewCount: 567,
    features: [
      'Visible Air Max unit',
      'Mesh upper for breathability',
      'Rubber outsole for durability',
      'Comfortable fit',
      'Modern design'
    ],
    specifications: {
      'Upper': 'Mesh and synthetic',
      'Midsole': 'Air Max 270 unit',
      'Outsole': 'Rubber',
      'Weight': '320g',
      'Heel Height': '32mm',
      'Drop': '8mm'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    name: 'Samsung 55" QLED TV',
    description: 'Experience stunning 4K UHD picture quality with Quantum Dot technology. Smart TV with built-in streaming apps and voice control.',
    price: 899,
    originalPrice: 1199,
    category: 'Electronics',
    brand: 'Samsung',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1461151304267-35c8b0b4b4e8?w=800'
    ],
    stock: 25,
    rating: 4.5,
    reviewCount: 423,
    features: [
      '4K UHD resolution',
      'Quantum Dot technology',
      'Smart TV platform',
      'Voice control',
      'Multiple HDMI ports'
    ],
    specifications: {
      'Screen Size': '55 inches',
      'Resolution': '3840 x 2160',
      'Display Type': 'QLED',
      'HDR': 'HDR10+',
      'Smart Platform': 'Tizen OS',
      'Connectivity': 'Wi-Fi, Bluetooth, Ethernet'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '6',
    name: 'Levi\'s 501 Original Jeans',
    description: 'The original blue jean. Since 1873, the 501 has been the standard for authentic American style. Made with premium denim and classic straight fit.',
    price: 89,
    originalPrice: 120,
    category: 'Fashion',
    brand: 'Levi\'s',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800'
    ],
    stock: 200,
    rating: 4.3,
    reviewCount: 1234,
    features: [
      'Original 501 fit',
      'Premium denim',
      'Classic straight leg',
      'Button fly',
      'Timeless style'
    ],
    specifications: {
      'Fit': 'Original',
      'Rise': 'Mid',
      'Leg': 'Straight',
      'Fabric': '100% Cotton',
      'Wash': 'Rigid',
      'Origin': 'USA'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockOrders: Order[] = [
  {
    id: '1',
    userId: '2',
    items: [
      {
        productId: '1',
        productName: 'MacBook Pro 16"',
        quantity: 1,
        price: 2499,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'
      }
    ],
    subtotal: 2499,
    tax: 199.92,
    shipping: 0,
    discount: 0,
    total: 2698.92,
    status: 'delivered',
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'card',
    paymentStatus: 'paid',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T14:15:00Z'
  }
];

export const mockDiscounts: Discount[] = [
  {
    id: '1',
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    minAmount: 100,
    maxDiscount: 50,
    expiresAt: '2024-12-31T23:59:59Z',
    isActive: true
  },
  {
    id: '2',
    code: 'SAVE20',
    type: 'fixed',
    value: 20,
    minAmount: 200,
    expiresAt: '2024-12-31T23:59:59Z',
    isActive: true
  }
];
