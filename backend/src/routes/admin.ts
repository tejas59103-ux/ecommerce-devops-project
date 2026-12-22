import { Router, Request, Response } from 'express';
import Joi from 'joi';
import { v4 as uuidv4 } from 'uuid';
import { mockProducts, mockOrders, mockUsers, mockDiscounts } from '../data/mockData';
import { Product, Order, User, Discount, ApiResponse, AuthRequest } from '../types';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

const productSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  price: Joi.number().positive().required(),
  originalPrice: Joi.number().positive().optional(),
  category: Joi.string().required(),
  brand: Joi.string().required(),
  images: Joi.array().items(Joi.string().uri()).required(),
  stock: Joi.number().integer().min(0).required(),
  features: Joi.array().items(Joi.string()).required(),
  specifications: Joi.object().pattern(Joi.string(), Joi.string()).required()
});

const discountSchema = Joi.object({
  code: Joi.string().required(),
  type: Joi.string().valid('percentage', 'fixed').required(),
  value: Joi.number().positive().required(),
  minAmount: Joi.number().positive().optional(),
  maxDiscount: Joi.number().positive().optional(),
  expiresAt: Joi.date().required()
});

// Dashboard stats
router.get('/dashboard', authenticateToken, requireAdmin, (req: AuthRequest, res: Response) => {
  try {
    const totalProducts = mockProducts.length;
    const totalOrders = mockOrders.length;
    const totalUsers = mockUsers.filter(u => u.role === 'customer').length;
    const totalRevenue = mockOrders
      .filter(o => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.total, 0);

    const recentOrders = mockOrders
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const lowStockProducts = mockProducts.filter(p => p.stock < 10);

    const response: ApiResponse<{
      stats: {
        totalProducts: number;
        totalOrders: number;
        totalUsers: number;
        totalRevenue: number;
      };
      recentOrders: Order[];
      lowStockProducts: Product[];
    }> = {
      success: true,
      data: {
        stats: {
          totalProducts,
          totalOrders,
          totalUsers,
          totalRevenue
        },
        recentOrders,
        lowStockProducts
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Product management
router.get('/products', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const response: ApiResponse<Product[]> = {
      success: true,
      data: mockProducts
    };

    res.json(response);
  } catch (error) {
    console.error('Get all products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/products', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const { error, value } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const newProduct: Product = {
      id: uuidv4(),
      ...value,
      rating: 0,
      reviewCount: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    mockProducts.push(newProduct);

    const response: ApiResponse<Product> = {
      success: true,
      data: newProduct,
      message: 'Product created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/products/:id', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { error, value } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const productIndex = mockProducts.findIndex(p => p.id === id);
    if (productIndex === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const updatedProduct = {
      ...mockProducts[productIndex],
      ...value,
      updatedAt: new Date().toISOString()
    };

    mockProducts[productIndex] = updatedProduct;

    const response: ApiResponse<Product> = {
      success: true,
      data: updatedProduct,
      message: 'Product updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/products/:id', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const productIndex = mockProducts.findIndex(p => p.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }

    mockProducts[productIndex].isActive = false;
    mockProducts[productIndex].updatedAt = new Date().toISOString();

    const response: ApiResponse<null> = {
      success: true,
      data: null,
      message: 'Product deactivated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Order management
router.get('/orders', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const response: ApiResponse<Order[]> = {
      success: true,
      data: mockOrders
    };

    res.json(response);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// User management
router.get('/users', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const users = mockUsers.map(user => ({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }));

    const response: ApiResponse<Omit<User, 'password'>[]> = {
      success: true,
      data: users
    };

    res.json(response);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Discount management
router.get('/discounts', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const response: ApiResponse<Discount[]> = {
      success: true,
      data: mockDiscounts
    };

    res.json(response);
  } catch (error) {
    console.error('Get discounts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/discounts', authenticateToken, requireAdmin, (req: Request, res: Response) => {
  try {
    const { error, value } = discountSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const newDiscount: Discount = {
      id: uuidv4(),
      ...value,
      isActive: true
    };

    mockDiscounts.push(newDiscount);

    const response: ApiResponse<Discount> = {
      success: true,
      data: newDiscount,
      message: 'Discount created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Create discount error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as adminRoutes };
