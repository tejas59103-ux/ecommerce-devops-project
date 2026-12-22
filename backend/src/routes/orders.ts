import { Router, Request, Response } from 'express';
import Joi from 'joi';
import { v4 as uuidv4 } from 'uuid';
import { mockOrders, mockProducts, mockUsers, mockDiscounts } from '../data/mockData';
import { Order, OrderItem, ApiResponse, AuthRequest } from '../types';
import { authenticateToken } from '../middleware/auth';

const router = Router();

const createOrderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      productId: Joi.string().required(),
      quantity: Joi.number().integer().min(1).required()
    })
  ).min(1).required(),
  shippingAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required()
  }).required(),
  paymentMethod: Joi.string().valid('card', 'paypal', 'apple_pay').required(),
  discountCode: Joi.string().optional()
});

// Create order
router.post('/', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { error, value } = createOrderSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { items, shippingAddress, paymentMethod, discountCode } = value;
    const userId = req.user!.id;

    // Validate products and calculate totals
    let subtotal = 0;
    const orderItems: OrderItem[] = [];

    for (const item of items) {
      const product = mockProducts.find(p => p.id === item.productId && p.isActive);
      if (!product) {
        return res.status(400).json({ error: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${product.name}. Available: ${product.stock}` 
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
        image: product.images[0]
      });
    }

    // Apply discount if provided
    let discount = 0;
    if (discountCode) {
      const discountObj = mockDiscounts.find(d => d.code === discountCode && d.isActive);
      if (discountObj && new Date(discountObj.expiresAt) > new Date()) {
        if (discountObj.minAmount && subtotal >= discountObj.minAmount) {
          if (discountObj.type === 'percentage') {
            discount = (subtotal * discountObj.value) / 100;
            if (discountObj.maxDiscount) {
              discount = Math.min(discount, discountObj.maxDiscount);
            }
          } else {
            discount = discountObj.value;
          }
        }
      }
    }

    // Calculate taxes and shipping
    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 100 ? 0 : 15; // Free shipping over $100
    const total = subtotal + tax + shipping - discount;

    // Create order
    const newOrder: Order = {
      id: uuidv4(),
      userId,
      items: orderItems,
      subtotal,
      tax,
      shipping,
      discount,
      total,
      status: 'pending',
      shippingAddress,
      paymentMethod,
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    mockOrders.push(newOrder);

    // Update product stock
    for (const item of items) {
      const product = mockProducts.find(p => p.id === item.productId);
      if (product) {
        product.stock -= item.quantity;
        product.updatedAt = new Date().toISOString();
      }
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: newOrder,
      message: 'Order created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user orders
router.get('/my-orders', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const userOrders = mockOrders
      .filter(order => order.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const response: ApiResponse<Order[]> = {
      success: true,
      data: userOrders
    };

    res.json(response);
  } catch (error) {
    console.error('Get user orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single order
router.get('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;
    const order = mockOrders.find(o => o.id === id && o.userId === userId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: order
    };

    res.json(response);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update order status (for admin)
router.patch('/:id/status', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    if (req.user!.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = mockOrders.find(o => o.id === id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();

    const response: ApiResponse<Order> = {
      success: true,
      data: order,
      message: 'Order status updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Cancel order
router.patch('/:id/cancel', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const order = mockOrders.find(o => o.id === id && o.userId === userId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.status === 'delivered' || order.status === 'cancelled') {
      return res.status(400).json({ error: 'Cannot cancel this order' });
    }

    order.status = 'cancelled';
    order.updatedAt = new Date().toISOString();

    // Restore product stock
    for (const item of order.items) {
      const product = mockProducts.find(p => p.id === item.productId);
      if (product) {
        product.stock += item.quantity;
        product.updatedAt = new Date().toISOString();
      }
    }

    const response: ApiResponse<Order> = {
      success: true,
      data: order,
      message: 'Order cancelled successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as orderRoutes };
