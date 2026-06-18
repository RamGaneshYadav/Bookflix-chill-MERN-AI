# 📚 Bookflix & Chill - Complete Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Features & Functions](#features--functions)
4. [Backend API Endpoints](#backend-api-endpoints)
5. [Frontend Components](#frontend-components)
6. [Database Models](#database-models)
7. [Authentication & Authorization](#authentication--authorization)
8. [Admin Dashboard](#admin-dashboard)
9. [Installation & Setup](#installation--setup)
10. [Environment Variables](#environment-variables)
11. [Testing & Deployment](#testing--deployment)

---

## 1. Project Overview

**Bookflix & Chill** is a full-stack MERN (MongoDB, Express, React, Node.js) application designed as a comprehensive digital book marketplace and subscription platform.

### Key Objectives
- 📖 Provide a modern book discovery and purchase platform
- 💳 Enable secure payment processing and subscription management
- 👤 Offer personalized book recommendations
- 🎯 Deliver role-based access control with admin management
- 📊 Real-time analytics and reporting

### Tech Stack
- **Frontend**: React.js, Redux Toolkit, Tailwind CSS, Framer Motion, React Router
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Stripe/Razorpay integration
- **Email**: Nodemailer
- **Cloud**: Cloudinary (image hosting)
- **Deployment**: Docker, Docker Compose, Nginx

---

## 2. Architecture

### System Design
```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (Browser)                         │
│                    React + Redux + Tailwind                     │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP/HTTPS
┌──────────────────────────▼──────────────────────────────────────┐
│                      Nginx Reverse Proxy                        │
│                      Port 80 / 443                              │
└──────────────────────────┬──────────────────────────────────────┘
           ┌──────────────┬──────────────┐
           │              │              │
    ┌──────▼──────┐ ┌────▼────────┐   │
    │  Frontend   │ │   Backend   │   │
    │  :3000      │ │   :5000     │   │
    └─────────────┘ └────┬────────┘   │
                         │            │
                  ┌──────▼──────────┐  │
                  │    MongoDB      │  │
                  │    :27017       │  │
                  └─────────────────┘  │
                  ┌──────────────────┐ │
                  │   Cloudinary    ◄──┘
                  │   (Image CDN)    │
                  └──────────────────┘
```

### Folder Structure
```
project/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express app setup
│   │   ├── server.js              # Server initialization
│   │   ├── config/
│   │   │   ├── db.js              # Database connection
│   │   │   └── cloudinary.config.js
│   │   ├── models/                # Mongoose schemas
│   │   ├── controllers/           # Business logic
│   │   ├── routes/                # API routes
│   │   ├── middleware/            # Auth, validation, error handling
│   │   ├── services/              # External services (email)
│   │   ├── validators/            # Input validation
│   │   ├── utils/                 # Helper functions
│   │   └── data/
│   │       └── bookSeed.js        # Database seed data
│   ├── scripts/                   # Database utilities
│   ├── tests/                     # Test suites
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── index.js
│   │   ├── App.js                 # Main app component
│   │   ├── components/            # Reusable React components
│   │   │   ├── admin/             # Admin-specific components
│   │   │   ├── Layout.js
│   │   │   └── ...
│   │   ├── pages/                 # Page components
│   │   ├── routes/                # Route configurations
│   │   ├── services/              # API calls & utilities
│   │   ├── store/                 # Redux store
│   │   └── utils/
│   ├── public/
│   ├── Dockerfile
│   └── tailwind.config.js
├── docs/                          # Documentation
├── docker-compose.yml             # Multi-container setup
├── nginx.conf                     # Nginx configuration
└── package.json                   # Root dependencies
```

---

## 3. Features & Functions

### 3.1 User Features

#### 📖 Book Discovery
- **Browse Books**: Paginated catalog with filtering and sorting
- **Search**: Full-text search across titles, authors, tags
- **Categories**: Organized book categorization
- **Featured & Premium**: Special sections for trending and premium content
- **Book Details**: Comprehensive information with ratings, reviews, samples

**Files**: `BooksPage.js`, `BookDetailPage.js`, `BookCard.js`

#### 🛒 Shopping Cart
- **Add to Cart**: Add books with quantity management
- **Cart Persistence**: Local storage and Redux state management
- **Cart Summary**: Real-time price calculations
- **Checkout Flow**: Secure checkout process

**Files**: `CartPage.js`, `cart.service.js`

#### 💳 Payments
- **Multiple Payment Methods**: Card, UPI, Net Banking
- **Payment Processing**: Razorpay/Stripe integration
- **Order Tracking**: Real-time payment status updates
- **Invoice Generation**: Automated invoice creation

**Files**: `CheckoutPage.js`, `payment.controller.js`, `payment.service.js`

#### 💌 Subscriptions
- **Subscription Plans**: Monthly/Annual options
- **Premium Access**: Unlimited premium book access
- **Auto-Renewal**: Automatic subscription management
- **Cancel/Downgrade**: User control over subscriptions

**Files**: `SubscriptionPage.js`, `SubscriptionSuccessPage.js`, `SubscriptionCancelPage.js`

#### ⭐ Ratings & Reviews
- **Leave Reviews**: User feedback on books
- **Star Rating**: 1-5 star rating system
- **Review Management**: Edit/delete own reviews
- **Community Ratings**: Aggregate ratings display

**Files**: `Review.model.js`, `review.controller.js`

#### 🤖 Smart Recommendations
- **Personalized Suggestions**: Based on reading history
- **Trending Books**: Popular picks from community
- **Similar Books**: Recommendations based on current book
- **User Preferences**: History-based suggestions

**Files**: `RecommendationsPage.js`, `recommendation.controller.js`

#### 👤 User Dashboard
- **Profile Management**: Edit user information
- **Order History**: View all purchases
- **Library**: Saved books and downloads
- **Wishlist**: Bookmarked titles
- **Reading List**: Track reading progress

**Files**: `DashboardPage.js`, `user.controller.js`

---

### 3.2 Admin Features

#### 🎛️ Admin Dashboard
- **Real-time Statistics**: 
  - Total Users count
  - Books inventory
  - Total Orders
  - Revenue metrics
  - Average ratings
  - Pending payments
- **Analytics Overview**: Charts and trends
- **Quick Actions**: Fast access to common tasks

**Files**: `AdminDashboardPage.js`, `admin.controller.js`

#### 📚 Book Management
- **Add Books**: Upload new titles with metadata
- **Edit Books**: Update pricing, details, availability
- **Delete Books**: Remove from catalog
- **Bulk Import**: CSV-based book import
- **Cover Management**: Image upload to Cloudinary

**Files**: `AdminBooksPage.js`, `book.controller.js`

#### 👥 User Management
- **View Users**: Complete user directory
- **User Details**: Detailed user profiles
- **Manage Roles**: Assign/revoke admin status
- **Suspend Users**: Disable problematic accounts
- **Export Data**: User data export functionality

**Files**: `AdminUsersPage.js`, `user.controller.js`

#### 📦 Order Management
- **Track Orders**: View all orders with status
- **Order Details**: Item list, pricing breakdown
- **Status Updates**: Mark orders as shipped/delivered
- **Refund Processing**: Handle returns and refunds

**Files**: `AdminOrdersPage.js`, `order.controller.js`

#### 💰 Payment Management
- **Verify Payments**: Confirm pending transactions
- **Refunds**: Process refund requests
- **Payment History**: Transaction records
- **Revenue Reports**: Financial analytics

**Files**: `AdminPaymentsPage.js`, `payment.controller.js`

#### 📊 Categories Management
- **CRUD Operations**: Create, Read, Update, Delete categories
- **Category Organization**: Hierarchical categorization
- **Book Association**: Link books to categories

**Files**: `AdminCategoriesPage.js`, `category.controller.js`

#### 🔔 Notifications Management
- **Notification Tracking**: View all notifications
- **Status Management**: Mark as read/unread
- **Bulk Actions**: Delete multiple notifications
- **User Notifications**: Send system notifications

**Files**: `AdminNotificationsPage.js`, `notification.controller.js`

#### ⭐ Reviews Management
- **Moderate Reviews**: Review user-submitted content
- **Flag Inappropriate**: Mark spam/inappropriate reviews
- **Delete Reviews**: Remove problematic feedback
- **View Statistics**: Review ratings and counts

**Files**: `AdminReviewsPage.js`, `review.controller.js`

#### ⚙️ Settings
- **System Configuration**: Global settings
- **Email Templates**: Customize email content
- **Payment Settings**: Configure payment providers
- **Tax & Fees**: Set pricing rules
- **API Keys**: Manage third-party integrations

**Files**: `AdminSettingsPage.js`, `settings.controller.js`

---

## 4. Backend API Endpoints

### 4.1 Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | User registration (user/admin) | ❌ |
| POST | `/login` | User login | ❌ |
| POST | `/logout` | Logout user | ✅ |
| POST | `/refresh-token` | Refresh JWT token | ✅ |
| POST | `/forgot-password` | Request password reset | ❌ |
| POST | `/reset-password/:token` | Reset password with token | ❌ |

### 4.2 Books Routes (`/api/books`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | List all books with pagination | ❌ |
| GET | `/:id` | Get book details | ❌ |
| POST | `/` | Create new book | ✅ Admin |
| PUT | `/:id` | Update book | ✅ Admin |
| DELETE | `/:id` | Delete book | ✅ Admin |
| GET | `/search?q=query` | Search books | ❌ |
| GET | `/category/:categoryId` | Get books by category | ❌ |

### 4.3 Cart Routes (`/api/cart`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | Get user's cart | ✅ |
| POST | `/add` | Add item to cart | ✅ |
| PUT | `/:itemId` | Update cart item | ✅ |
| DELETE | `/:itemId` | Remove from cart | ✅ |
| DELETE | `/` | Clear entire cart | ✅ |

### 4.4 Orders Routes (`/api/orders`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | Get user orders | ✅ |
| POST | `/` | Create new order | ✅ |
| GET | `/:id` | Get order details | ✅ |
| PUT | `/:id/status` | Update order status | ✅ Admin |
| DELETE | `/:id` | Cancel order | ✅ |

### 4.5 Payments Routes (`/api/payments`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/create-order` | Create payment order | ✅ |
| POST | `/verify` | Verify payment | ✅ |
| GET | `/history` | Payment history | ✅ |
| POST | `/:id/refund` | Request refund | ✅ |

### 4.6 Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/dashboard` | Dashboard statistics | ✅ Admin |
| GET | `/analytics` | Detailed analytics | ✅ Admin |
| GET | `/users` | List all users | ✅ Admin |
| GET | `/books` | List all books | ✅ Admin |
| GET | `/orders` | List all orders | ✅ Admin |
| GET | `/payments` | Payment list | ✅ Admin |
| GET | `/reviews` | Review moderation | ✅ Admin |
| POST | `/:orderId/refund` | Process refund | ✅ Admin |
| DELETE | `/users/:userId` | Delete user | ✅ Admin |
| DELETE | `/books/:bookId` | Delete book | ✅ Admin |

### 4.7 User Routes (`/api/users`)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/profile` | Get user profile | ✅ |
| PUT | `/profile` | Update profile | ✅ |
| PUT | `/password` | Change password | ✅ |
| GET | `/library` | Get user library | ✅ |
| GET | `/recommendations` | Get personalized recommendations | ✅ |

---

## 5. Frontend Components

### 5.1 Layout Components

#### `Layout.js`
- Main application wrapper
- Navigation bar with auth state
- Responsive design
- Theme toggle (dark/light)
- Admin button for authenticated admins

**Props**: None (uses Redux state)

#### `DashboardSidebar.js`
- Collapsible navigation sidebar
- User menu dropdown
- Theme preferences

#### `DashboardTopbar.js`
- Header with branding
- Search functionality
- Quick action buttons

### 5.2 Common Components

#### `BookCard.js`
Displays individual book with:
- Cover image
- Title & author
- Price
- Star rating
- Add to cart button
- Quick preview

```jsx
<BookCard
  book={bookData}
  onAddToCart={handleAddCart}
  onViewDetails={handleViewBook}
/>
```

#### `StarRating.js`
5-star rating display and input:
- Interactive rating selection
- Display only mode
- Hover effects

```jsx
<StarRating
  rating={4.5}
  count={240}
  onRate={handleRate}
  interactive={true}
/>
```

#### `Toast.js`
Toast notifications system:
- Success, error, info, warning types
- Auto-dismiss
- Customizable duration

```jsx
<Toast
  type="success"
  message="Book added to cart!"
  duration={3000}
/>
```

#### `LoadingSkeleton.js`
Skeleton screen for loading states:
- Smooth transitions
- Multiple variants

### 5.3 Admin Components

#### `AdminLayout.js`
Admin panel wrapper with:
- Responsive sidebar navigation
- Sticky header
- Logout functionality
- Breadcrumb navigation

#### `AdminSidebar.js`
Navigation menu for admin section:
- 10 menu items (Books, Users, Orders, etc.)
- Active state highlighting
- Badge notifications
- Icons with labels

#### Admin Page Components

**`AdminDashboardPage.js`**
- 6 stat cards (Users, Books, Orders, Revenue, Reviews, Authors)
- Recent orders table
- Trending books section
- Pending payments alert
- Real-time data updates

**`AdminBooksPage.js`**
- Book list with pagination
- Add new book form
- Edit/Delete functionality
- Search and filters

**`AdminUsersPage.js`**
- User directory
- View user details
- Manage roles
- Suspend/activate users

**`AdminOrdersPage.js`**
- Order list with status
- Order details modal
- Status update functionality
- Refund options

**`AdminPaymentsPage.js`**
- Payment verification list
- Payment details
- Approve/reject payments
- Refund management

**`AdminReviewsPage.js`**
- User reviews moderation
- Flag inappropriate reviews
- Delete reviews
- Review statistics

**`AdminCategoriesPage.js`**
- Category list
- Add/edit categories
- Manage book-category associations

**`AdminNotificationsPage.js`**
- Notification tracking
- Mark as read
- Bulk delete
- Filter by type

**`AdminSettingsPage.js`**
- System settings form
- Email configuration
- Payment provider settings
- Tax and fee management

### 5.4 Page Components

#### `HomePage.js`
Landing page with:
- Featured books carousel
- Category sections
- Top-rated books
- Latest releases
- Call-to-action for subscriptions

#### `BooksPage.js`
Book catalog with:
- Grid/list view toggle
- Filtering (category, price, rating)
- Sorting options
- Pagination
- Infinite scroll option

#### `BookDetailPage.js`
Detailed book information:
- Large cover image
- Complete metadata
- User reviews section
- Related books
- Add to cart/wishlist
- Read sample

#### `CartPage.js`
Shopping cart interface:
- Item list with images
- Quantity selectors
- Remove item buttons
- Price summary
- Coupon code input
- Checkout button

#### `CheckoutPage.js`
Secure checkout flow:
- Shipping address form
- Billing information
- Payment method selection
- Order review
- Place order button

#### `LoginPage.js`
User authentication:
- Email/password form
- Remember me checkbox
- Forgot password link
- Sign-up link
- Social login options (optional)

#### `RegisterPage.js`
User registration:
- Name, email, password fields
- Role selection (user/admin)
- Admin code verification
- Terms acceptance
- Captcha (optional)

#### `AdminLoginPage.js`
Dedicated admin login:
- Email/password fields
- Security messaging
- Redirect to admin dashboard on success
- Error handling for non-admins

#### `DashboardPage.js`
User personal dashboard:
- Profile summary
- Quick stats
- Recent purchases
- Recommended books
- Account settings link

#### `SubscriptionPage.js`
Subscription plans:
- Plan comparison
- Feature details
- Price display
- Subscribe button
- Auto-renewal info

#### `SubscriptionSuccessPage.js`
Post-subscription confirmation:
- Success message
- Subscription details
- Dashboard link
- Email confirmation info

#### `RecommendationsPage.js`
Personalized recommendations:
- Algorithm-based suggestions
- Trending books
- Similar to purchased
- Based on reading history

---

## 6. Database Models

### 6.1 User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  role: Enum ['user', 'admin'],
  avatar: String,
  phoneNumber: String,
  address: Object,
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean,
  subscription: {
    status: Enum,
    plan: String,
    expiresAt: Date
  }
}
```

### 6.2 Book Model
```javascript
{
  _id: ObjectId,
  title: String,
  synopsis: String,
  description: String,
  author: String,
  tags: Array,
  category: ObjectId (ref: Category),
  language: String,
  publicationDate: Date,
  pageCount: Number,
  price: Number,
  priceINR: Number,
  currency: String,
  coverImage: String,
  pdfUrl: String,
  featured: Boolean,
  premium: Boolean,
  likes: Number,
  ratingAverage: Number,
  ratingCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 6.3 Order Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: Array [{
    bookId: ObjectId,
    title: String,
    price: Number,
    quantity: Number
  }],
  totalPrice: Number,
  shippingAddress: Object,
  status: Enum ['pending', 'shipped', 'delivered', 'cancelled'],
  paymentStatus: Enum ['pending', 'completed', 'failed'],
  paymentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 6.4 Review Model
```javascript
{
  _id: ObjectId,
  bookId: ObjectId (ref: Book),
  userId: ObjectId (ref: User),
  rating: Number (1-5),
  title: String,
  content: String,
  likes: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 6.5 Payment Model
```javascript
{
  _id: ObjectId,
  orderId: ObjectId (ref: Order),
  userId: ObjectId (ref: User),
  amount: Number,
  status: Enum ['pending', 'completed', 'failed', 'refunded'],
  paymentMethod: String,
  transactionId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 6.6 Subscription Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  plan: Enum ['monthly', 'annual'],
  status: Enum ['active', 'cancelled', 'expired'],
  startDate: Date,
  endDate: Date,
  autoRenew: Boolean,
  price: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 6.7 Category Model
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  icon: String,
  slug: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 6.8 Notification Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  message: String,
  type: Enum ['order', 'payment', 'recommendation', 'system'],
  read: Boolean,
  actionUrl: String,
  createdAt: Date,
  expiresAt: Date
}
```

---

## 7. Authentication & Authorization

### 7.1 JWT Authentication Flow

1. **Registration**
   - User submits email, password, name
   - Password hashed with bcrypt
   - User created in database
   - JWT token generated and returned

2. **Login**
   - User submits credentials
   - Password verified against hash
   - JWT token created with payload: `{userId, role}`
   - Token sent to client and stored in Redux + localStorage

3. **Authenticated Requests**
   - Client sends token in Authorization header: `Bearer <token>`
   - Server middleware verifies token
   - User context attached to request
   - Operation proceeds if authorized

### 7.2 Role-Based Access Control (RBAC)

#### Middleware: `auth.middleware.js`
```javascript
authenticate()      // Verifies JWT token
authorize(role)     // Checks user role
```

#### Admin Routes Protection
- All admin routes wrapped with `authenticate()` and `authorize('admin')`
- Non-admins receive 403 Forbidden response
- Admin registration requires secret code

#### User Routes Protection
- User-specific data requires authentication
- Users can only access their own data
- Admin can access any user data

### 7.3 Security Features

- **Password Hashing**: Bcrypt with salt rounds (10)
- **Token Expiration**: 24-hour JWT validity
- **Refresh Tokens**: Implement token rotation
- **HTTPS**: Enforced in production
- **CORS**: Configured for specific origins
- **Rate Limiting**: Prevent brute force attacks
- **Input Validation**: Sanitize all inputs

---

## 8. Admin Dashboard

### 8.1 Dashboard Statistics

#### Stat Cards Display
1. **Total Users**
   - Live count of registered users
   - Trend indicator (↑↓)

2. **Total Books**
   - Books in catalog
   - Inventory status

3. **Total Orders**
   - Orders processed
   - Month-to-date count

4. **Total Revenue**
   - Aggregated sales
   - Currency conversion

5. **Average Ratings**
   - Community average rating
   - Rating count

6. **Author Popularity**
   - Top authors by title count
   - Ranking display

### 8.2 Analytics Features

- **Charts & Graphs**: Revenue trends, user growth
- **Time Period Filters**: Daily, weekly, monthly, yearly
- **Export Reports**: PDF/CSV export functionality
- **Comparison**: Period-over-period analysis

### 8.3 Navigation Structure

**Sidebar Menu Items**:
1. Dashboard
2. Books Management
3. User Management
4. Order Management
5. Payment Processing
6. Categories
7. Reviews
8. Notifications
9. Settings
10. Logout

Each with badge notifications for pending items (Payments: 2, Notifications: 3)

---

## 9. Installation & Setup

### 9.1 Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Docker & Docker Compose (optional)
- npm or yarn

### 9.2 Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# MONGODB_URI=mongodb://localhost:27017/bookflix
# JWT_SECRET=your_secret_key
# ADMIN_REGISTRATION_CODE=ADMIN2024

# Seed database
npm run seed

# Start server
npm run dev    # Development
npm start      # Production
```

### 9.3 Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
REACT_APP_API_URL=http://localhost:5000/api

# Start dev server
npm run dev

# Build for production
npm run build
```

### 9.4 Docker Setup

```bash
# From project root
docker-compose up -d

# Checks services
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## 10. Environment Variables

### Backend (.env)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/bookflix
DB_NAME=bookflix

# JWT
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=24h
REFRESH_TOKEN_EXPIRE=7d

# Admin
ADMIN_REGISTRATION_CODE=ADMIN2024

# Email
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app_specific_password
EMAIL_FROM=noreply@bookflix.com

# Payment
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Cloudinary
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env.local)

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=development
```

---

## 11. Testing & Deployment

### 11.1 Testing

#### Backend Tests
```bash
cd backend
npm run test           # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

#### Frontend Tests
```bash
cd frontend
npm test             # Run tests
npm run test:coverage # Coverage report
```

### 11.2 Build & Deployment

#### Frontend Build
```bash
cd frontend
npm run build
# Output: build/ folder ready for deployment
```

#### Backend Build
```bash
cd backend
npm run build
# Minified production-ready code
```

#### Docker Deployment
```bash
# Build images
docker-compose build

# Deploy
docker-compose up -d

# Production with specific image tag
docker build -t bookflix:1.0.0 .
docker push your-registry/bookflix:1.0.0
```

#### Cloud Deployment (Heroku)
```bash
# Backend
cd backend
git push heroku main

# Frontend (Vercel, Netlify, etc.)
cd frontend
npm run build
# Deploy build/ folder
```

### 11.3 Performance Optimization

- **Frontend**: Code splitting, lazy loading, image optimization
- **Backend**: Database indexing, caching with Redis
- **API**: Response compression, pagination
- **Images**: Cloudinary CDN for fast delivery

### 11.4 Monitoring & Logging

- **Backend Logs**: Winston/Morgan logging
- **Error Tracking**: Sentry integration
- **Performance**: New Relic or DataDog
- **Uptime**: Monitoring tools (Pingdom, UptimeRobot)

---

## 12. Future Enhancements

- 📱 Mobile app (React Native)
- 🤖 AI-powered recommendations
- 📚 E-reader functionality
- 🎓 Educational content platform
- 🌐 Multi-language support
- 📊 Advanced analytics dashboard
- 🔐 Two-factor authentication
- 💬 Live chat support

---

## 13. Support & Troubleshooting

### Common Issues

**MongoDB Connection Failed**
```
Solution: Ensure MongoDB service is running
- Windows: mongod
- Mac: brew services start mongodb-community
- Docker: docker run -d -p 27017:27017 mongo
```

**CORS Errors**
```
Solution: Update CORS_ORIGIN in .env
CORS_ORIGIN=http://localhost:3000
```

**JWT Token Expired**
```
Solution: Use refresh token endpoint
POST /api/auth/refresh-token
```

**Image Upload Failed**
```
Solution: Check Cloudinary credentials
- Verify API key and secret
- Check file size limits
```

---

## 14. License & Credits

**Bookflix & Chill © 2026**

### Technology Credits
- React.js & Redux Team
- Express.js Community
- MongoDB & Mongoose
- Tailwind CSS
- Framer Motion
- And all open-source contributors

---

## Contact & Support

- 📧 Email: support@bookflix.local
- 🐛 Bug Reports: GitHub Issues
- 💡 Feature Requests: GitHub Discussions
- 📖 Documentation: Check /readme-doc folder

---

**Last Updated**: June 8, 2026
**Version**: 1.0.0
**Status**: Production Ready
