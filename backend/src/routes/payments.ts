import { Router, Request, Response } from 'express';
import Joi from 'joi';
import { v4 as uuidv4 } from 'uuid';
import { mockOrders } from '../data/mockData';
import { PaymentIntent, ApiResponse, AuthRequest } from '../types';
import { authenticateToken } from '../middleware/auth';

const router = Router();

const createPaymentIntentSchema = Joi.object({
  orderId: Joi.string().required(),
  amount: Joi.number().positive().required()
});

// Create payment intent (mock Stripe)
router.post('/create-payment-intent', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { error, value } = createPaymentIntentSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { orderId, amount } = value;
    const userId = req.user!.id;

    // Find order
    const order = mockOrders.find(o => o.id === orderId && o.userId === userId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.paymentStatus === 'paid') {
      return res.status(400).json({ error: 'Order already paid' });
    }

    // Create mock payment intent
    const paymentIntent: PaymentIntent = {
      id: `pi_${uuidv4()}`,
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      status: 'requires_payment_method',
      clientSecret: `pi_${uuidv4()}_secret_${uuidv4()}`
    };

    const response: ApiResponse<PaymentIntent> = {
      success: true,
      data: paymentIntent,
      message: 'Payment intent created successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Confirm payment (mock Stripe)
router.post('/confirm-payment', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { paymentIntentId, orderId } = req.body;
    const userId = req.user!.id;

    if (!paymentIntentId || !orderId) {
      return res.status(400).json({ error: 'Payment intent ID and order ID are required' });
    }

    // Find order
    const order = mockOrders.find(o => o.id === orderId && o.userId === userId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Mock payment confirmation (90% success rate)
    const isSuccessful = Math.random() > 0.1;

    if (isSuccessful) {
      order.paymentStatus = 'paid';
      order.status = 'processing';
      order.updatedAt = new Date().toISOString();

      const response: ApiResponse<{ order: any, paymentIntent: PaymentIntent }> = {
        success: true,
        data: {
          order,
          paymentIntent: {
            id: paymentIntentId,
            amount: Math.round(order.total * 100),
            currency: 'usd',
            status: 'succeeded',
            clientSecret: `pi_${paymentIntentId}_secret_confirmed`
          }
        },
        message: 'Payment confirmed successfully'
      };

      res.json(response);
    } else {
      order.paymentStatus = 'failed';
      order.updatedAt = new Date().toISOString();

      const response: ApiResponse<{ order: any, paymentIntent: PaymentIntent }> = {
        success: false,
        data: {
          order,
          paymentIntent: {
            id: paymentIntentId,
            amount: Math.round(order.total * 100),
            currency: 'usd',
            status: 'canceled',
            clientSecret: `pi_${paymentIntentId}_secret_failed`
          }
        },
        error: 'Payment failed. Please try again.'
      };

      res.status(400).json(response);
    }
  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get payment methods (mock)
router.get('/payment-methods', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const mockPaymentMethods = [
      {
        id: 'pm_1',
        type: 'card',
        card: {
          brand: 'visa',
          last4: '4242',
          expMonth: 12,
          expYear: 2025
        }
      },
      {
        id: 'pm_2',
        type: 'card',
        card: {
          brand: 'mastercard',
          last4: '5555',
          expMonth: 8,
          expYear: 2026
        }
      }
    ];

    const response: ApiResponse<any[]> = {
      success: true,
      data: mockPaymentMethods
    };

    res.json(response);
  } catch (error) {
    console.error('Get payment methods error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Refund payment (mock)
router.post('/refund', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { orderId, amount } = req.body;
    const userId = req.user!.id;

    if (!orderId) {
      return res.status(400).json({ error: 'Order ID is required' });
    }

    // Find order
    const order = mockOrders.find(o => o.id === orderId && o.userId === userId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.paymentStatus !== 'paid') {
      return res.status(400).json({ error: 'Order is not paid' });
    }

    const refundAmount = amount || order.total;
    order.paymentStatus = 'refunded';
    order.updatedAt = new Date().toISOString();

    const response: ApiResponse<{ order: any, refund: any }> = {
      success: true,
      data: {
        order,
        refund: {
          id: `re_${uuidv4()}`,
          amount: Math.round(refundAmount * 100),
          currency: 'usd',
          status: 'succeeded',
          created: new Date().toISOString()
        }
      },
      message: 'Refund processed successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Refund payment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as paymentRoutes };
