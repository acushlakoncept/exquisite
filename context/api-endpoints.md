# API Endpoints Documentation

## 🚧 STATUS: PLANNED (Not Yet Implemented)

This document outlines the planned API endpoints for the Exquisite Edibles backend. None of these endpoints are currently implemented.

## 🌐 Base URL

- **Development**: `http://localhost:3001/api`
- **Production**: `https://api.exquisiteedibles.com/api` (planned)

## 🔐 Authentication

### Headers Required
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

### Token Format
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400
}
```

## 👤 Authentication Endpoints

### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+234901234567"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "token": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

### Logout User
```http
POST /api/auth/logout
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### Get User Profile
```http
GET /api/auth/profile
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "+234901234567",
      "address": "123 Lagos Street, Lagos, Nigeria",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

### Update User Profile
```http
PUT /api/auth/profile
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+234901234567",
  "address": "123 Lagos Street, Lagos, Nigeria"
}
```

## 🛍️ Product Endpoints

### Get All Products
```http
GET /api/products
```

**Query Parameters:**
- `category` (optional): Filter by category
- `search` (optional): Search products by name
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

**Response:**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "uuid",
        "name": "Classic Granola",
        "description": "Our signature homemade granola...",
        "price": 5500,
        "currency": "NGN",
        "imageUrl": "/images/classic_granola.jpg",
        "category": "granola",
        "inStock": true,
        "stockQuantity": 50
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 17,
      "totalPages": 1
    }
  }
}
```

### Get Single Product
```http
GET /api/products/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "product": {
      "id": "uuid",
      "name": "Classic Granola",
      "description": "Our signature homemade granola made with rolled oats, honey, almonds, and dried fruits. Perfect for a healthy breakfast or snack.",
      "price": 5500,
      "currency": "NGN",
      "imageUrl": "/images/classic_granola.jpg",
      "category": "granola",
      "inStock": true,
      "stockQuantity": 50,
      "variants": [
        {
          "id": "variant-1",
          "name": "Small (250g)",
          "price": 5500
        },
        {
          "id": "variant-2",
          "name": "Large (500g)",
          "price": 10000
        }
      ]
    }
  }
}
```

### Search Products
```http
GET /api/products/search?q=granola&category=granola
```

**Query Parameters:**
- `q` (required): Search query
- `category` (optional): Filter by category
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter

## 🛒 Cart Endpoints

### Get User Cart
```http
GET /api/cart
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "cart": {
      "id": "uuid",
      "userId": "uuid",
      "items": [
        {
          "id": "uuid",
          "productId": "uuid",
          "product": {
            "name": "Classic Granola",
            "price": 5500,
            "imageUrl": "/images/classic_granola.jpg"
          },
          "quantity": 2,
          "unitPrice": 5500,
          "totalPrice": 11000
        }
      ],
      "totalItems": 2,
      "totalAmount": 11000,
      "currency": "NGN"
    }
  }
}
```

### Add Item to Cart
```http
POST /api/cart/items
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "productId": "uuid",
  "quantity": 2,
  "variantId": "variant-1" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to cart",
  "data": {
    "cartItem": {
      "id": "uuid",
      "productId": "uuid",
      "quantity": 2,
      "unitPrice": 5500,
      "totalPrice": 11000
    }
  }
}
```

### Update Cart Item Quantity
```http
PUT /api/cart/items/:id
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "quantity": 3
}
```

### Remove Item from Cart
```http
DELETE /api/cart/items/:id
```

**Headers:** `Authorization: Bearer <token>`

### Clear Cart
```http
DELETE /api/cart
```

**Headers:** `Authorization: Bearer <token>`

## 📦 Order Endpoints

### Get User Orders
```http
GET /api/orders
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": "uuid",
        "orderNumber": "EE-2024-0001",
        "status": "confirmed",
        "totalAmount": 15500,
        "currency": "NGN",
        "paymentStatus": "paid",
        "shippingAddress": "123 Lagos Street, Lagos, Nigeria",
        "createdAt": "2024-01-01T00:00:00Z",
        "items": [
          {
            "product": {
              "name": "Classic Granola",
              "imageUrl": "/images/classic_granola.jpg"
            },
            "quantity": 2,
            "unitPrice": 5500,
            "totalPrice": 11000
          }
        ]
      }
    ]
  }
}
```

### Create Order
```http
POST /api/orders
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "shippingAddress": {
    "street": "123 Lagos Street",
    "city": "Lagos",
    "state": "Lagos State",
    "country": "Nigeria",
    "postalCode": "100001"
  },
  "paymentMethod": "paystack",
  "notes": "Please deliver between 9 AM - 5 PM"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "order": {
      "id": "uuid",
      "orderNumber": "EE-2024-0001",
      "status": "pending",
      "totalAmount": 15500,
      "currency": "NGN",
      "paymentStatus": "pending",
      "paymentUrl": "https://checkout.paystack.com/..."
    }
  }
}
```

### Get Single Order
```http
GET /api/orders/:id
```

**Headers:** `Authorization: Bearer <token>`

## 💳 Payment Endpoints

### Create Payment Intent
```http
POST /api/payment/intent
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "orderId": "uuid",
  "paymentMethod": "paystack"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentUrl": "https://checkout.paystack.com/...",
    "reference": "payment_reference",
    "amount": 15500,
    "currency": "NGN"
  }
}
```

### Confirm Payment
```http
POST /api/payment/confirm
```

**Request Body:**
```json
{
  "reference": "payment_reference",
  "orderId": "uuid"
}
```

### Payment Webhook
```http
POST /api/payment/webhook
```

**Headers:** `X-Paystack-Signature: signature`

## 🔍 Admin Endpoints (Planned)

### Create Product
```http
POST /api/admin/products
```

### Update Product
```http
PUT /api/admin/products/:id
```

### Delete Product
```http
DELETE /api/admin/products/:id
```

### Get All Orders (Admin)
```http
GET /api/admin/orders
```

### Update Order Status
```http
PUT /api/admin/orders/:id/status
```

## 📊 Analytics Endpoints (Future)

### Get Sales Analytics
```http
GET /api/admin/analytics/sales
```

### Get User Analytics
```http
GET /api/admin/analytics/users
```

### Get Product Performance
```http
GET /api/admin/analytics/products
```

## ❌ Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": {
      "field": "email",
      "value": "",
      "constraint": "required"
    }
  }
}
```

### Common Error Codes
- `VALIDATION_ERROR` - Input validation failed
- `AUTHENTICATION_ERROR` - Invalid or missing token
- `AUTHORIZATION_ERROR` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `DUPLICATE_ERROR` - Resource already exists
- `PAYMENT_ERROR` - Payment processing failed
- `SERVER_ERROR` - Internal server error

## 🔧 Implementation Priority

### Phase 1 (High Priority)
1. ✅ Authentication endpoints
2. ✅ Product endpoints (read-only)
3. ✅ User profile endpoints

### Phase 2 (Medium Priority)
1. ✅ Cart management endpoints
2. ✅ Order creation endpoints
3. ✅ Payment integration

### Phase 3 (Low Priority)
1. ✅ Admin endpoints
2. ✅ Analytics endpoints
3. ✅ Advanced search features

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- Prices are stored in kobo (multiply by 100 for display)
- All responses include appropriate HTTP status codes
- Rate limiting will be implemented for all endpoints
- API versioning may be added in the future (`/api/v1/...`)