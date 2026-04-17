# E-Shop Full Stack Application Documentation

## Project Overview
This is a full-stack e-commerce application built with **Angular (v19)** on the frontend and **Node.js with TypeScript (NodeTS)** and **MongoDB** on the backend.

---

## Backend Setup (NodeTS)

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally at `mongodb://localhost:27017`)

### Installation & Run
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database (adds dummy products and users):
   ```bash
   npm run seed
   ```
4. Start the server in development mode:
   ```bash
   npm run dev
   ```
   *The server will run on [http://localhost:3000](http://localhost:3000)*

---

## Frontend Setup (Angular)

### Installation & Run
1. From the project root, install dependencies:
   ```bash
   npm install
   ```
2. Start the Angular application:
   ```bash
   npm start
   ```
   *The application will be available at [http://localhost:4444](http://localhost:4444)*

---

## Docker Setup

To run everything (Frontend, Backend, and MongoDB) using Docker:
```bash
docker-compose up --build
```
- **Frontend**: [http://localhost:4200](http://localhost:4200)
- **Backend API**: [http://localhost:3000/api](http://localhost:3000/api)
- **MongoDB**: `localhost:27017`

---

## Login Credentials

Use these credentials to test the application features:

### 1. Admin User
- **Username**: `emilys`
- **Password**: `emilyspass`
- **Role**: `ADMIN`
- **Permissions**: Full access to product management, dashboard, and all orders.

### 2. Regular User
- **Username**: `johnd`
- **Password**: `johnpassword`
- **Role**: `USER`
- **Permissions**: Browse products, add to cart/wishlist, and create/view own orders.

---

## API Endpoints Summary

### Auth
- `POST /api/auth/login` - User Login
- `POST /api/users/add` - User Registration (as per existing frontend service)
- `POST /api/auth/refresh` - Refresh JWT Token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/search?q=...` - Search products
- `GET /api/products/category-list` - Get categories
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products/add` - Add product (Admin Only)

### Orders
- `POST /api/orders` - Create order (Auth Required)
- `GET /api/orders` - Get orders (User's own or all if Admin)
- `GET /api/orders/:id` - Get specific order
- `PUT /api/orders/:id/status` - Update order status (Admin Only)
