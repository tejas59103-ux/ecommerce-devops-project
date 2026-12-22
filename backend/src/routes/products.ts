import { Router, Request, Response } from 'express';
import Joi from 'joi';
import { mockProducts } from '../data/mockData';
import { Product, ApiResponse } from '../types';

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

// Get all products with filtering, sorting, and pagination
router.get('/', (req: Request, res: Response) => {
  try {
    const {
      page = '1',
      limit = '12',
      category,
      brand,
      minPrice,
      maxPrice,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    let filteredProducts = [...mockProducts.filter(p => p.isActive)];

    // Apply filters
    if (category) {
      filteredProducts = filteredProducts.filter(p => 
        p.category.toLowerCase().includes((category as string).toLowerCase())
      );
    }

    if (brand) {
      filteredProducts = filteredProducts.filter(p => 
        p.brand.toLowerCase().includes((brand as string).toLowerCase())
      );
    }

    if (minPrice) {
      filteredProducts = filteredProducts.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filteredProducts = filteredProducts.filter(p => p.price <= Number(maxPrice));
    }

    if (search) {
      const searchTerm = (search as string).toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm)
      );
    }

    // Apply sorting
    filteredProducts.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Product];
      let bValue: any = b[sortBy as keyof Product];

      if (sortBy === 'price') {
        aValue = a.price;
        bValue = b.price;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    // Apply pagination
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    const response: ApiResponse<{
      products: Product[];
      pagination: {
        currentPage: number;
        totalPages: number;
        totalProducts: number;
        hasNext: boolean;
        hasPrev: boolean;
      };
      filters: {
        categories: string[];
        brands: string[];
        priceRange: { min: number; max: number };
      };
    }> = {
      success: true,
      data: {
        products: paginatedProducts,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(filteredProducts.length / limitNum),
          totalProducts: filteredProducts.length,
          hasNext: endIndex < filteredProducts.length,
          hasPrev: pageNum > 1
        },
        filters: {
          categories: [...new Set(mockProducts.map(p => p.category))],
          brands: [...new Set(mockProducts.map(p => p.brand))],
          priceRange: {
            min: Math.min(...mockProducts.map(p => p.price)),
            max: Math.max(...mockProducts.map(p => p.price))
          }
        }
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single product
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = mockProducts.find(p => p.id === id && p.isActive);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const response: ApiResponse<Product> = {
      success: true,
      data: product
    };

    res.json(response);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get related products
router.get('/:id/related', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = mockProducts.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const relatedProducts = mockProducts
      .filter(p => p.id !== id && p.category === product.category && p.isActive)
      .slice(0, 4);

    const response: ApiResponse<Product[]> = {
      success: true,
      data: relatedProducts
    };

    res.json(response);
  } catch (error) {
    console.error('Get related products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search products
router.get('/search/:query', (req: Request, res: Response) => {
  try {
    const { query } = req.params;
    const { limit = '10' } = req.query;

    const searchTerm = query.toLowerCase();
    const searchResults = mockProducts
      .filter(p => p.isActive && (
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
      ))
      .slice(0, Number(limit));

    const response: ApiResponse<Product[]> = {
      success: true,
      data: searchResults
    };

    res.json(response);
  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export { router as productRoutes };
