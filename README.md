# Makkal Marunthakam Store - Full Stack MERN Application

## 🌿 Project Overview

Makkal Marunthakam Store is a comprehensive e-commerce web application for traditional and herbal medicine products. Built using the MERN stack (MongoDB, Express.js, React.js, Node.js), this platform enables customers to browse, purchase, and track orders while providing administrators with tools to manage products, orders, and customers.

## ✨ Features

### User Features
- 🔐 User registration and authentication with JWT
- 🛍️ Browse products by category and search functionality
- 🛒 Shopping cart management
- 📦 Order placement and tracking
- 👤 User profile management
- 📱 Responsive design for all devices

### Admin Features
- 📊 Admin dashboard with statistics
- 🌿 Product management (CRUD operations)
- 📋 Order management and status updates
- 👥 Customer management
- 📈 Real-time order and inventory tracking

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Context API** - State management
- **Axios** - HTTP client
- **CSS3** - Styling

## 📁 Project Structure

```
makkal-marunthakam/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── ProductCard.js
    │   │   ├── PrivateRoute.js
    │   │   └── AdminRoute.js
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Products.js
    │   │   ├── ProductDetail.js
    │   │   ├── Cart.js
    │   │   ├── Checkout.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Profile.js
    │   │   ├── Orders.js
    │   │   └── admin/
    │   │       ├── AdminDashboard.js
    │   │       ├── AdminProducts.js
    │   │       ├── AdminOrders.js
    │   │       └── AdminUsers.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/makkal-marunthakam
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📊 Database Setup

### MongoDB Local Setup

1. Install MongoDB on your system
2. Start MongoDB service:
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo service mongod start
```

### MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string and update `MONGODB_URI` in `.env`

## 👤 Default Admin Account

To create an admin account, you can either:

1. Register a new user through the UI
2. Manually update the user role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## 🎯 Usage

### Customer Flow
1. Register/Login to the platform
2. Browse products by category or search
3. Add products to cart
4. Proceed to checkout
5. Enter shipping information
6. Place order
7. Track order status in "My Orders"

### Admin Flow
1. Login with admin account
2. Access admin dashboard
3. Manage products (add, edit, delete)
4. View and update order status
5. Manage customer accounts

## 🔌 API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Product Routes
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Order Routes
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders/myorders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

### User Routes
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (admin)

## 🎨 Product Categories

- Herbal Powder
- Herbal Oil
- Ayurvedic Medicine
- Herbal Tea
- Supplements
- Personal Care
- Other

## 📦 Order Status Flow

1. **Pending** - Order received
2. **Processing** - Order being prepared
3. **Shipped** - Order dispatched
4. **Delivered** - Order completed
5. **Cancelled** - Order cancelled

## 🔐 Security Features

- JWT authentication
- Password hashing with bcrypt
- Protected routes (user & admin)
- Input validation
- CORS enabled

## 🌐 Deployment

### Backend Deployment (Heroku/Render)
1. Create account and new app
2. Set environment variables
3. Deploy from Git repository

### Frontend Deployment (Netlify/Vercel)
1. Build the production version: `npm run build`
2. Deploy the `build` folder
3. Set environment variables if needed

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the ISC License.

## 📞 Contact & Support

For questions or support, please contact:
- Email: info@makkalmarunthakam.com
- Website: [Coming Soon]

## 🙏 Acknowledgments

- Traditional medicine practitioners for their valuable knowledge
- MERN stack community for excellent documentation
- Contributors and testers

## 📝 Future Enhancements

- [ ] Payment gateway integration
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Invoice generation
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

**Made with ❤️ for promoting traditional and herbal medicines**
"# makkalmarunthagam" 
"# makkalmarunthagam" 
