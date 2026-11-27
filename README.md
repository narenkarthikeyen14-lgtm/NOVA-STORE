
# NOVA STORE – E-Commerce Web Application

NOVA STORE is a full-stack e-commerce web application developed as part of the Thiranex Full Stack Development Internship – Task 3. It provides an online shopping experience with product browsing, user authentication, shopping cart management, order placement, and administrative product and order management.

## Live Demo

- **Frontend:** https://nova-store-gules.vercel.app/
- **Backend API:** https://nova-store-production-3e53539f.up.railway.app/
- **GitHub Repository:** https://github.com/narenkarthikeyen14-lgtm/NOVA-STORE

## Project Overview

NOVA STORE is designed to provide customers with a simple and user-friendly online shopping platform. Customers can browse products, search and filter items, add products to their cart, place orders, and track their order history.

Administrators can manage products, monitor customer orders, and update order statuses through a dedicated admin dashboard.

## Features

### Customer Features
- User registration and login
- Secure authentication using JWT
- Password hashing using bcrypt
- Browse available products
- Search products
- Filter products by category
- Add products to shopping cart
- Update product quantities
- Remove products from cart
- Persistent shopping cart using localStorage
- Checkout and order placement
- View order history

### Admin Features
- Admin dashboard
- Add new products
- Delete existing products
- View customer orders
- Update order statuses
- Monitor product stock
- Role-based access control

### Additional Features
- Stock availability validation
- Automatic stock reduction after successful order placement
- Protected API routes
- Responsive user interface
- Backend API integration

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- Sequelize ORM
- MySQL
- JSON Web Tokens (JWT)
- bcryptjs
- CORS

### Deployment
- Vercel – Frontend hosting
- Railway – Backend hosting and MySQL database
- GitHub – Source code management

## Project Structure

```text
NOVA-STORE/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/narenkarthikeyen14-lgtm/NOVA-STORE.git
cd NOVA-STORE
```

### 2. Frontend Setup

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ecommerce_db
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Replace the database credentials and JWT secret with your own local configuration.

Start the backend:

```bash
npm run dev
```

The frontend will run at:

http://localhost:5173

The backend will run at:

http://localhost:5000

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DB_HOST | MySQL database hostname |
| DB_PORT | MySQL database port |
| DB_NAME | MySQL database name |
| DB_USER | MySQL database username |
| DB_PASSWORD | MySQL database password |
| JWT_SECRET | Secret used for JWT authentication |
| FRONTEND_URL | Allowed frontend origin |

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

**Security:** Never commit `.env` files, database passwords, or JWT secrets to GitHub.

## Database

The application uses MySQL for storing:

- User accounts and roles
- Product information
- Product stock details
- Customer orders
- Order items

Sequelize ORM is used for database connectivity and model synchronization.

## Testing

The application was tested for the following functionalities:

- User registration and login
- Duplicate registration validation
- Password validation
- Product listing and search
- Category filtering
- Shopping cart operations
- Checkout and order creation
- Order history
- Admin product management
- Admin order status updates
- Stock validation and reduction
- Role-based access control
- Protected API routes

## Future Enhancements

- Online payment gateway integration
- Product reviews and ratings
- Wishlist functionality
- Email notifications
- Advanced product filtering
- Order tracking enhancements

## Internship Details

**Internship Organization:** Thiranex  
**Project:** Task 3 – E-Commerce Web Application  
**Project Name:** NOVA STORE  
**Domain:** Full Stack Web Development

## Author

**Naren Karthikeyen**

GitHub: https://github.com/narenkarthikeyen14-lgtm

---

© 2026 NOVA STORE. All rights reserved.
