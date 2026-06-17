# TechZone Backend API 🚀

A robust **REST API** for the TechZone Electronics E-Commerce platform, built with **Node.js**, **Express**, and **MongoDB Atlas**.

---

## 🔗 Related Repository

> **Frontend:** [TechZone-frontend](https://github.com/aliasad211/TechZone-frontend)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB Atlas | Cloud database |
| Mongoose | ODM for MongoDB |
| JWT | Authentication |
| Bcrypt.js | Password hashing |
| Cloudinary | Image storage |
| Multer | File upload handling |
| Nodemon | Development auto-restart |

---

## 📁 Project Structure

```
TechZone-backend/
├── config/
│   └── db.js                # MongoDB connection
├── controllers/
│   ├── authController.js    # Register, Login, Logout
│   ├── productController.js # CRUD for products
│   ├── orderController.js   # Order management
│   └── adminController.js   # Admin operations
├── middleware/
│   └── authMiddleware.js    # JWT auth & role guard
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   └── Review.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   ├── cartRoutes.js
│   ├── userRoutes.js
│   ├── reviewRoutes.js
│   └── adminRoutes.js
├── .env.example             # Environment variable template
├── server.js                # Entry point
└── package.json
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Add product (Admin) |
| PUT | `/api/products/:id` | Update product (Admin) |
| DELETE | `/api/products/:id` | Delete product (Admin) |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place order |
| GET | `/api/orders/my` | Get my orders |
| GET | `/api/orders/:id` | Get order detail |
| PUT | `/api/orders/:id` | Update order status (Admin) |

### Cart
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart/add` | Add item to cart |
| PUT | `/api/cart/update` | Update cart item |
| DELETE | `/api/cart/remove/:id` | Remove cart item |
| DELETE | `/api/cart/clear` | Clear cart |

### Reviews
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews/:productId` | Add review |
| GET | `/api/reviews/:productId` | Get product reviews |
| DELETE | `/api/reviews/:id` | Delete review |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats` | Dashboard stats |
| GET | `/api/admin/users` | All users |
| PUT | `/api/admin/orders/:id` | Update order |

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/aliasad211/TechZone-backend.git
cd TechZone-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_atlas_uri

JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> ⚠️ **Never commit your `.env` file. It is already listed in `.gitignore`.**

### 4. Run the server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Server will start at: `http://localhost:5000`

---

## 🗄️ Database

- **MongoDB Atlas** is used as the cloud database.
- A separate database named `techzone_store` is used for this project.
- Data is organized into collections: `users`, `products`, `orders`, `reviews`.

---

## 🔐 Authentication

- JWT-based authentication is used.
- Tokens are sent via HTTP headers: `Authorization: Bearer <token>`
- Role-based access: `user` and `admin` roles.

---

## 📦 Product Categories

Mobiles · Laptops · Tablets · TVs · Audio · Cameras · Gaming · Accessories · Smart Home · Wearables

---

## 👤 Author

**Ali Asad**
- GitHub: [@aliasad211](https://github.com/aliasad211)
- Email: info.aliasad785@gmail.com
