# My Express App

A complete Express.js REST API with JWT authentication, role-based access control (RBAC), and CRUD operations.

## Features

- ✅ **JWT Authentication** - Token-based authentication with user_id and role
- ✅ **Role-Based Access Control** - Admin and User roles with different permissions
- ✅ **Separate Auth Endpoints** - Different login/register routes for Admin and User
- ✅ **Input Validation** - Express-validator for request validation
- ✅ **CRUD Operations** - Complete product management system
- ✅ **Security** - Helmet, CORS, Rate Limiting
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **MongoDB Integration** - Mongoose ODM
- ✅ **Password Hashing** - Bcrypt for secure password storage
- ✅ **Pagination & Filtering** - Advanced query features
- ✅ **Clean Architecture** - All source code organized in `src/` folder

## Project Structure

```
my-express-app/
├── src/                          # Source code directory
│   ├── config/                   # Configuration files
│   │   ├── db.js                # Database configuration
│   │   └── env.js               # Environment variables
│   ├── controllers/              # Route controllers
│   │   ├── admin/               # Admin controllers
│   │   │   └── authController.js
│   │   ├── user/                # User controllers
│   │   │   └── authController.js
│   │   └── productController.js # Product CRUD operations
│   ├── models/                   # Database models
│   │   ├── User.js              # User model (admin & user)
│   │   └── Product.js           # Product model
│   ├── routes/                   # Route definitions
│   │   ├── admin/               # Admin routes
│   │   │   └── auth.js
│   │   ├── user/                # User routes
│   │   │   └── auth.js
│   │   └── products.js          # Product routes
│   ├── middleware/               # Custom middleware
│   │   ├── auth.js              # Authentication & authorization
│   │   ├── validators.js        # Input validation rules
│   │   └── errorHandler.js      # Error handling
│   ├── utils/                    # Utility functions
│   │   └── jwt.js               # JWT utilities
│   └── app.js                    # Application entry point
├── tests/                        # Test files
│   └── api.test.js              # API tests
├── public/                       # Static files
├── .env                          # Environment variables
├── .gitignore                   # Git ignore file
├── package.json                 # Project configuration
└── README.md                    # Documentation
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn

### Setup Steps

1. **Clone or create the project directory**
   ```bash
   mkdir my-express-app
   cd my-express-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create/Edit `.env` file in the root directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/my-express-app
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Server will start on** `http://localhost:5000`

## API Endpoints

### Admin Endpoints

#### Register Admin
```http
POST /api/admin/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "Admin123"
}
```

#### Admin Login
```http
POST /api/admin/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "Admin123"
}
```

### User Endpoints

#### Register User
```http
POST /api/user/auth/register
Content-Type: application/json

{
  "name": "Regular User",
  "email": "user@example.com",
  "password": "User123"
}
```

#### User Login
```http
POST /api/user/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "User123"
}
```

#### Get User Profile (Protected - User only)
```http
GET /api/user/profile
Authorization: Bearer <token>
```

### Product Endpoints (Admin Only)

#### Get All Products
```http
GET /api/products?page=1&limit=10&category=electronics&search=laptop
Authorization: Bearer <admin_token>
```

#### Get Single Product
```http
GET /api/products/:id
Authorization: Bearer <admin_token>
```

#### Create Product
```http
POST /api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "stock": 50
}
```

#### Update Product
```http
PUT /api/products/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Updated Laptop",
  "price": 899.99,
  "stock": 45
}
```

#### Delete Product
```http
DELETE /api/products/:id
Authorization: Bearer <admin_token>
```

## Folder Structure Explanation

### `/src` Directory
All source code is organized in the `src/` folder for better code organization and separation from configuration files.

- **`config/`** - Application configuration (database, environment)
- **`controllers/`** - Business logic for handling requests
  - `admin/` - Admin-specific controllers
  - `user/` - User-specific controllers
- **`models/`** - Database schemas and models
- **`routes/`** - API route definitions
  - `admin/` - Admin routes
  - `user/` - User routes
- **`middleware/`** - Custom middleware functions
- **`utils/`** - Utility functions and helpers
- **`app.js`** - Main application file

### Root Directory
- **`.env`** - Environment configuration (not committed to git)
- **`.gitignore`** - Git ignore rules
- **`package.json`** - Project metadata and dependencies
- **`tests/`** - Test files
- **`public/`** - Static files (images, CSS, etc.)

## Authentication Flow

### Admin Flow
1. Admin registers via `/api/admin/auth/register`
2. User role is automatically set to `"admin"`
3. Admin logs in via `/api/admin/auth/login`
4. JWT token is returned containing `user_id` and `role: "admin"`
5. Admin can access all product CRUD endpoints with the token

### User Flow
1. User registers via `/api/user/auth/register`
2. User role is automatically set to `"user"`
3. User logs in via `/api/user/auth/login`
4. JWT token is returned containing `user_id` and `role: "user"`
5. User can only access `/api/user/profile` to get their details

## JWT Token Structure

The JWT token contains:
```json
{
  "id": "user_id_here",
  "role": "admin" // or "user"
}
```

## Validation Rules

### Registration
- **name**: 2-50 characters, required
- **email**: Valid email format, required, unique
- **password**: Min 6 characters, must contain uppercase, lowercase, and number

### Login
- **email**: Valid email format, required
- **password**: Required

### Product
- **name**: 2-100 characters, required
- **description**: Max 500 characters, required
- **price**: Positive number, required
- **category**: Required
- **stock**: Non-negative integer, optional (default: 0)

## Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Helmet**: Security HTTP headers
- **CORS**: Cross-Origin Resource Sharing enabled
- **Input Validation**: Express-validator for all inputs
- **Role-Based Access**: Admin and User role separation

## Error Handling

All errors return a consistent format:
```json
{
  "success": false,
  "message": "Error message here",
  "errors": [] // Optional validation errors
}
```

## Testing the API

### Using cURL

**Register Admin:**
```bash
curl -X POST http://localhost:5000/api/admin/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin User","email":"admin@test.com","password":"Admin123"}'
```

**Admin Login:**
```bash
curl -X POST http://localhost:5000/api/admin/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"Admin123"}'
```

**Create Product (with admin token):**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{"name":"Laptop","description":"Gaming laptop","price":1200,"category":"Electronics","stock":10}'
```

**Register User:**
```bash
curl -X POST http://localhost:5000/api/user/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Regular User","email":"user@test.com","password":"User123"}'
```

**User Login:**
```bash
curl -X POST http://localhost:5000/api/user/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"User123"}'
```

**Get User Profile (with user token):**
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_USER_TOKEN"
```

## Running Tests

```bash
npm test
```

Tests are located in the `tests/` directory and cover:
- Admin authentication
- User authentication
- Product CRUD operations
- Input validation
- Authorization checks

## Database Models

### User Model
- name (String, required)
- email (String, required, unique)
- password (String, required, hashed)
- role (String, enum: ['user', 'admin'])
- isActive (Boolean, default: true)
- timestamps (createdAt, updatedAt)

### Product Model
- name (String, required)
- description (String, required)
- price (Number, required)
- category (String, required)
- stock (Number, default: 0)
- createdBy (ObjectId, ref: User)
- isActive (Boolean, default: true)
- timestamps (createdAt, updatedAt)

## Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution**: Ensure MongoDB is running. Start with `mongod` command.

### JWT Token Invalid
```
401 - Not authorized to access this route
```
**Solution**: Check if token is in format `Bearer <token>` in Authorization header.

### Validation Errors
```
400 - Validation failed
```
**Solution**: Check request body matches validation rules.

### Module Not Found
```
Error: Cannot find module './config/env'
```
**Solution**: Ensure all files are in the correct locations within the `src/` directory.

## Development

### Run in development mode
```bash
npm run dev
```

### Run tests
```bash
npm test
```

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a strong `JWT_SECRET`
3. Configure MongoDB Atlas or production database
4. Enable HTTPS
5. Set up proper logging
6. Configure rate limiting based on your needs
7. Restrict admin registration in production

## Scripts

- `npm start` - Start the server
- `npm run dev` - Start with nodemon (auto-restart)
- `npm test` - Run tests with Jest

## License

ISC

## Support

For issues and questions, please create an issue in the repository.
