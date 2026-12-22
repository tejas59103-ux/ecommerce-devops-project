import express, { Request, Response } from 'express';
import Joi from 'joi';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { mockReviews } from '../data/reviews';
import { mockProducts } from '../data/products';
import { mockUsers } from '../data/users';
import { ApiResponse } from '../types';

const router = express.Router();

const createReviewSchema = Joi.object({
  productId: Joi.string().required(),
  rating: Joi.number().min(1).max(5).required(),
  title: Joi.string().min(3).max(100).required(),
  comment: Joi.string().min(10).max(1000).required()
});

// Get reviews for a product
router.get('/product/:productId', (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const { page = '1', limit = '10', sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    // Check if product exists
    const product = mockProducts.find(p => p.id === productId && p.isActive);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Get reviews for the product
    let productReviews = mockReviews.filter(r => r.productId === productId);

    // Sort reviews
    productReviews.sort((a, b) => {
      const aValue = a[sortBy as keyof typeof a];
      const bValue = b[sortBy as keyof typeof b];
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    // Calculate stats
    const totalReviews = productReviews.length;
    const averageRating = totalReviews > 0 
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews 
      : 0;

    const ratingDistribution = {
      5: productReviews.filter(r => r.rating === 5).length,
      4: productReviews.filter(r => r.rating === 4).length,
      3: productReviews.filter(r => r.rating === 3).length,
      2: productReviews.filter(r => r.rating === 2).length,
      1: productReviews.filter(r => r.rating === 1).length,
    };

    // Apply pagination
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedReviews = productReviews.slice(startIndex, endIndex);

    const response: ApiResponse<{
      reviews: typeof paginatedReviews;
      stats: {
        averageRating: number;
        totalReviews: number;
        ratingDistribution: typeof ratingDistribution;
      };
      pagination: {
        currentPage: number;
        totalPages: number;
        totalReviews: number;
        hasNext: boolean;
        hasPrev: boolean;
      };
    }> = {
      success: true,
      data: {
        reviews: paginatedReviews,
        stats: {
          averageRating: Math.round(averageRating * 10) / 10,
          totalReviews,
          ratingDistribution
        },
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(totalReviews / limitNum),
          totalReviews,
          hasNext: endIndex < totalReviews,
          hasPrev: pageNum > 1
        }
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a review
router.post('/', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { error, value } = createReviewSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { productId, rating, title, comment } = value;
    const userId = req.user!.id;

    // Check if product exists
    const product = mockProducts.find(p => p.id === productId && p.isActive);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if user already reviewed this product
    const existingReview = mockReviews.find(r => r.productId === productId && r.userId === userId);
    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this product' });
    }

    // Get user info
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Create new review
    const newReview = {
      id: uuidv4(),
      productId,
      userId,
      userName: `${user.firstName} ${user.lastName}`,
      userEmail: user.email,
      rating,
      title,
      comment,
      isVerified: true,
      helpful: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    mockReviews.push(newReview);

    // Update product rating
    const productReviews = mockReviews.filter(r => r.productId === productId);
    const newAverageRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
    
    const productIndex = mockProducts.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
      mockProducts[productIndex].rating = Math.round(newAverageRating * 10) / 10;
      mockProducts[productIndex].reviewCount = productReviews.length;
      mockProducts[productIndex].updatedAt = new Date().toISOString();
    }

    const response: ApiResponse<typeof newReview> = {
      success: true,
      data: newReview,
      message: 'Review created successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a review
router.put('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { rating, title, comment } = req.body;
    const userId = req.user!.id;

    const reviewIndex = mockReviews.findIndex(r => r.id === id && r.userId === userId);
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    // Update review
    mockReviews[reviewIndex] = {
      ...mockReviews[reviewIndex],
      rating: rating || mockReviews[reviewIndex].rating,
      title: title || mockReviews[reviewIndex].title,
      comment: comment || mockReviews[reviewIndex].comment,
      updatedAt: new Date().toISOString()
    };

    // Update product rating
    const productId = mockReviews[reviewIndex].productId;
    const productReviews = mockReviews.filter(r => r.productId === productId);
    const newAverageRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
    
    const productIndex = mockProducts.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
      mockProducts[productIndex].rating = Math.round(newAverageRating * 10) / 10;
      mockProducts[productIndex].reviewCount = productReviews.length;
      mockProducts[productIndex].updatedAt = new Date().toISOString();
    }

    const response: ApiResponse<typeof mockReviews[reviewIndex]> = {
      success: true,
      data: mockReviews[reviewIndex],
      message: 'Review updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a review
router.delete('/:id', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const reviewIndex = mockReviews.findIndex(r => r.id === id && r.userId === userId);
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    const productId = mockReviews[reviewIndex].productId;
    mockReviews.splice(reviewIndex, 1);

    // Update product rating
    const productReviews = mockReviews.filter(r => r.productId === productId);
    const newAverageRating = productReviews.length > 0 
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length 
      : 0;
    
    const productIndex = mockProducts.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
      mockProducts[productIndex].rating = Math.round(newAverageRating * 10) / 10;
      mockProducts[productIndex].reviewCount = productReviews.length;
      mockProducts[productIndex].updatedAt = new Date().toISOString();
    }

    const response: ApiResponse<null> = {
      success: true,
      data: null,
      message: 'Review deleted successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Mark review as helpful
router.post('/:id/helpful', (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const reviewIndex = mockReviews.findIndex(r => r.id === id);
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    mockReviews[reviewIndex].helpful += 1;

    const response: ApiResponse<{ helpful: number }> = {
      success: true,
      data: { helpful: mockReviews[reviewIndex].helpful },
      message: 'Review marked as helpful'
    };

    res.json(response);
  } catch (error) {
    console.error('Mark helpful error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
