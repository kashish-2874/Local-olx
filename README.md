# E-Commerce Full Stack Application

A complete e-commerce application with React frontend and Node.js/Express/MongoDB backend.

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend runs on: `http://localhost:5000`

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:3000`

## 📦 Features

### Backend
- ✅ User Authentication (Register/Login)
- ✅ Product Management
- ✅ Shopping Cart
- ✅ Orders Management
- ✅ Payment Processing
- ✅ Product Reviews & Ratings
- ✅ Categories

### Frontend
- ✅ Product Listing & Search
- ✅ Product Details & Reviews
- ✅ User Authentication
- ✅ Shopping Cart Management
- ✅ Checkout Process
- ✅ Order Tracking
- ✅ User Profile Management

## 📁 Project Structure

```
hackathon/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Order.js
│   │   │   ├── Category.js
│   │   │   ├── Cart.js
│   │   │   └── Payment.js
│   │   ├── routes/
│   │   │   ├── users.js
│   │   │   ├── products.js
│   │   │   ├── orders.js
│   │   │   ├── categories.js
│   │   │   ├── cart.js
│   │   │   └── payments.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   │   ├── ProductsPage.jsx
    │   │   ├── ProductDetail.jsx
    │   │   ├── CartPage.jsx
    │   │   ├── CheckoutPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── ProfilePage.jsx
    │   │   └── OrdersPage.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── styles/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── vite.config.js
    ├── package.json
    └── index.html
```

## 🔗 API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/search/:query` - Search products
- `POST /api/products/:id/reviews` - Add review

### Cart
- `GET /api/cart/:userId` - Get user cart
- `POST /api/cart/:userId/add` - Add to cart
- `DELETE /api/cart/:userId/remove/:productId` - Remove from cart
- `PUT /api/cart/:userId/update/:productId` - Update quantity
- `DELETE /api/cart/:userId/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/user/:userId` - Get user orders
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/payment` - Update payment status

### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment details
- `PATCH /api/payments/:id/status` - Update payment status

## 🔐 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/ecommerce
PORT=5000
JWT_SECRET=your-secret-key-change-this
NODE_ENV=development
```

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs (Password hashing)
- jsonwebtoken (JWT)

### Frontend
- React 18
- React Router DOM
- Axios
- Vite
- CSS3

## 📝 Testing the Application

1. Register a new user account
2. Browse products
3. Add items to cart
4. Proceed to checkout
5. Place an order
6. View order history in profile

## 🚨 MongoDB Setup

### Using Docker (Recommended)
```bash
docker run -d --name mongodb -p 27017:27017 mongo:latest
```

### Or use MongoDB Atlas Cloud
Update `MONGODB_URI` in `.env` with your connection string

## 💡 Next Steps

- Add payment gateway integration (Stripe, PayPal)
- Implement email notifications
- Add product images upload
- Add admin panel
- Implement inventory management
- Add order tracking with real-time updates

## 📄 License

MIT License

## 👥 Support

For issues and questions, please create an issue in the repository.
