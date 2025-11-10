# Dilligent Shop – MERN E-commerce Starter

This project delivers a full-stack e-commerce experience built with the MERN stack:

- **MongoDB Atlas** for persisting products and cart sessions
- **Express.js** & **Node.js** for the REST API
- **React** with **React Router** for the client
- **Tailwind CSS** for a clean, responsive UI

## Project Structure

```
/client   → React frontend (Vite, Tailwind, React Router)
/server   → Express backend (MongoDB Atlas, product/cart routes)
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas cluster (or compatible MongoDB connection string)

### 1. Configure Environment Variables

#### Backend

Create `server/.env` using `server/env.example` as a guide:

```
MONGO_URI=your_mongodb_atlas_connection_string
MONGO_DB_NAME=ecommerce
PORT=5000
CLIENT_URL=http://localhost:5173
```

#### Frontend

Create `client/.env` using `client/env.example`:

```
VITE_API_URL=http://localhost:5000/api
VITE_PORT=5173
```

### 2. Install Dependencies

From the project root run:

```
cd server && npm install
cd ../client && npm install
```

### 3. Run the Development Servers

In separate terminals:

```
cd server
npm run dev
```

```
cd client
npm run dev
```

The React app will open at `http://localhost:5173` and proxy API requests to the backend at `http://localhost:5000/api`.

## API Overview

- `GET /api/products` – fetch all products (supports optional `search` and `category` query params)
- `GET /api/products/:id` – fetch a single product
- `GET /api/cart/:sessionId` – fetch cart contents for a session
- `POST /api/cart` – add/update a product in the cart (`sessionId`, `productId`, `quantity`)
- `DELETE /api/cart/:productId` – remove a product from the cart (`sessionId` via query/header/body)

Sample products are automatically seeded in MongoDB on the first server start when the collection is empty.

## Frontend Highlights

- Responsive layout with Tailwind CSS
- Product catalogue with search and category filters
- Product details view
- Cart management with persistent session storage (localStorage)
- React Context for lightweight state management

## Next Steps & Stretch Ideas

- Add authentication and user-specific carts
- Track orders and implement a checkout flow
- Extend filters (price range, sorting)
- Configure production-ready build pipelines and hosting

Enjoy building with Dilligent Shop!

