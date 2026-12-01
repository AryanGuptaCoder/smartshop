# SmartShop — Full-stack e-commerce project

A premium minimalist e-commerce starter built with React, Node.js, Express and MongoDB. It includes a customer storefront, JWT authentication, catalogue search/filter/sort, product details, cart, wishlist, checkout, order history and an admin workspace.

## Requirements
- Node.js 20+ and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally
1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
2. Copy `client/.env.example` to `client/.env`.
3. From the project root run:
   ```bash
   npm install
   npm run install:all
   npm run seed
   npm run dev
   ```
4. Open `http://localhost:5173`. API runs on `http://localhost:5000`.

If you prefer separate installs, run `npm install` inside `server` and `client`, then start each with `npm run dev`.

## Demo admin
- Email: `admin@smartshop.com`
- Password: `Admin@12345`

Change this password and the JWT secret before deploying. Seed creates demo products and resets the demo admin password.

## Features
### Customer
- Register / sign in / sign out
- Browse catalogue, text search, category filter and sorting
- Product detail and stock display
- Cart persisted in browser local storage
- Server-backed wishlist for signed-in users
- Checkout with address, Cash on Delivery or clearly labelled simulated test payment
- Order history

### Admin
- Protected admin-only routes
- Overview metrics and recent orders
- Add and archive products
- View customers
- Update order fulfilment status

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/me`
- `GET /api/products`, `GET /api/products/:id`
- `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` (admin)
- `GET /api/wishlist`, `POST /api/wishlist/:productId`
- `POST /api/orders`, `GET /api/orders/mine`
- `GET /api/orders`, `PATCH /api/orders/:id/status` (admin)
- `GET /api/admin/stats`, `GET /api/admin/customers`

## Important implementation notes
- The `TEST_CARD` payment option is a demonstration flag only. It does not collect card data, contact a payment gateway, or move real money. For production payments, integrate a provider such as Razorpay or Stripe on the server and verify signed payment webhooks before marking an order paid.
- Product images in the seed data use remote Unsplash URLs. Replace them with your own licensed assets or connect Cloudinary/S3 for uploads.
- Before production: use HTTPS, rotate secrets, configure strict CORS, add email verification/password reset, validation and audit logging, pagination for admin lists, rate limits on all sensitive endpoints, payment webhooks, shipping integration, and automated tests.
- Order stock is decremented at order placement. A production system should use MongoDB transactions and restore stock on cancellations/refunds.
