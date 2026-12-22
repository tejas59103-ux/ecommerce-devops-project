# E-commerce Platform

A modern, full-stack e-commerce platform built with Next.js, React, TypeScript, and Express.js. This project demonstrates comprehensive business logic, modern UI/UX design, and professional development practices using mock data and APIs.

## 🚀 Project Overview

**ShopEase** is a comprehensive e-commerce platform that showcases modern web development practices with a focus on user experience, business logic, and scalable architecture. The platform features a complete shopping experience from product discovery to checkout, along with administrative capabilities.

### Key Features

- **🛍️ Product Catalog**: Advanced search, filtering, and sorting capabilities
- **🛒 Shopping Cart**: Persistent cart with real-time updates and inventory management
- **💳 Checkout Flow**: Secure payment processing with mock Stripe integration
- **👤 User Authentication**: Complete auth system with role-based access control
- **📊 Admin Dashboard**: Comprehensive management interface for products, orders, and users
- **📱 Responsive Design**: Modern UI with smooth animations and mobile-first approach

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library with hooks and context
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Zustand** - State management
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe backend development
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Joi** - Input validation
- **CORS** - Cross-origin resource sharing

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Concurrently** - Run multiple scripts
- **Nodemon** - Development server

## 📁 Project Structure

```
ecommerce/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── middleware/     # Custom middleware
│   │   ├── data/          # Mock data
│   │   ├── types/         # TypeScript type definitions
│   │   └── server.ts      # Main server file
│   ├── Dockerfile         # Production Docker image
│   ├── Dockerfile.dev     # Development Docker image
│   ├── .dockerignore      # Docker ignore file
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Next.js React application
│   ├── app/               # App Router pages
│   ├── components/        # Reusable React components
│   ├── contexts/          # React context providers
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript type definitions
│   ├── Dockerfile         # Production Docker image
│   ├── Dockerfile.dev     # Development Docker image
│   ├── .dockerignore      # Docker ignore file
│   ├── package.json
│   └── next.config.js
├── docker-compose.yml      # Production Docker Compose
├── docker-compose.dev.yml  # Development Docker Compose
├── .dockerignore          # Root Docker ignore file
├── package.json           # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Docker & Docker Compose (optional, for containerized deployment)

### Installation

#### Option 1: Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the backend (port 5000) and frontend (port 3000) servers concurrently.

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Health Check: http://localhost:5000/api/health

#### Option 2: Docker Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce
   ```

2. **Start with Docker Compose (Development)**
   ```bash
   npm run docker:dev
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

#### Option 3: Docker Production

1. **Build and start production containers**
   ```bash
   npm run docker:build
   npm run docker:up
   ```

2. **View logs**
   ```bash
   npm run docker:logs
   ```

3. **Stop containers**
   ```bash
   npm run docker:down
   ```

### Demo Credentials

**Admin Account:**
- Email: `admin@ecommerce.com`
- Password: `password`

**Customer Account:**
- Email: `john@example.com`
- Password: `password`

## 🎯 Features Overview

### 🛍️ Product Management
- **Product Catalog**: Browse products with advanced filtering and search
- **Product Details**: Detailed product pages with specifications and reviews
- **Inventory Management**: Real-time stock tracking and low-stock alerts
- **Category Management**: Organized product categorization

### 🛒 Shopping Experience
- **Shopping Cart**: Add/remove items with quantity management
- **Wishlist**: Save favorite products for later
- **Search & Filter**: Advanced product discovery
- **Responsive Design**: Optimized for all devices

### 💳 Checkout & Payments
- **Secure Checkout**: Multi-step checkout process
- **Payment Processing**: Mock Stripe integration
- **Order Management**: Track order status and history
- **Address Management**: Save and manage shipping addresses

### 👤 User Management
- **Authentication**: Secure login/register system
- **User Profiles**: Manage personal information
- **Order History**: View past purchases
- **Role-based Access**: Customer and admin roles

### 📊 Admin Dashboard
- **Product Management**: CRUD operations for products
- **Order Management**: Process and track orders
- **User Management**: Manage customer accounts
- **Analytics**: Sales and inventory insights
- **Discount Management**: Create and manage promotional codes

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get products with filtering/pagination
- `GET /api/products/:id` - Get single product
- `GET /api/products/search/:query` - Search products

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status (admin)

### Payments
- `POST /api/payments/create-payment-intent` - Create payment intent
- `POST /api/payments/confirm-payment` - Confirm payment
- `POST /api/payments/refund` - Process refund

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones (#3b82f6, #2563eb, #1d4ed8)
- **Secondary**: Gray tones (#64748b, #475569, #334155)
- **Success**: Green (#4ade80)
- **Warning**: Orange (#f59e0b)
- **Error**: Red (#ef4444)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold weights (600-700)
- **Body**: Regular weight (400)
- **Small Text**: Medium weight (500)

### Components
- **Buttons**: Multiple variants (primary, secondary, outline, ghost)
- **Cards**: Consistent shadow and border radius
- **Forms**: Accessible input fields with validation
- **Navigation**: Responsive navbar with mobile menu

## 🚀 Deployment

### Docker Deployment

#### Local Docker Production
```bash
# Build and start production containers
npm run docker:build
npm run docker:up

# View logs
npm run docker:logs

# Stop containers
npm run docker:down
```

#### Cloud Deployment with Docker

**AWS ECS / Google Cloud Run / Azure Container Instances:**
1. Build and push images to container registry
2. Deploy using docker-compose.yml configuration
3. Set environment variables in your cloud platform

**DigitalOcean App Platform:**
1. Connect your GitHub repository
2. Use the provided docker-compose.yml
3. Set environment variables in the platform

### Traditional Deployment

#### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL
3. Deploy automatically on push to main branch

#### Backend (Railway/Heroku)
1. Create a new project on your preferred platform
2. Set environment variables:
   - `PORT`: Server port (usually auto-assigned)
   - `JWT_SECRET`: Secret key for JWT tokens
   - `NODE_ENV`: Set to 'production'
3. Deploy from your repository

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=https://your-frontend-domain.com
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
```

## 🧪 Testing

The project includes comprehensive mock data and APIs for testing:

- **Products**: 6 sample products with full details
- **Users**: Admin and customer accounts
- **Orders**: Sample order history
- **Payments**: Mock Stripe integration with 90% success rate

## 📈 Business Logic

### Pricing & Discounts
- Dynamic pricing with original/sale prices
- Percentage and fixed amount discounts
- Minimum order requirements
- Expiration dates for promotions

### Inventory Management
- Real-time stock tracking
- Low stock alerts
- Out-of-stock handling
- Stock restoration on order cancellation

### Order Processing
- Multi-step order workflow
- Status tracking (pending → processing → shipped → delivered)
- Automatic stock deduction
- Tax and shipping calculations

### User Experience
- Persistent shopping cart
- Search with autocomplete
- Responsive design
- Loading states and error handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Unsplash** for high-quality product images
- **Lucide React** for beautiful icons
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations

---

**Built with ❤️ for modern e-commerce experiences**
