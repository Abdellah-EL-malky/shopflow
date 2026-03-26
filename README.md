# ShopFlow — E-Commerce REST API + Frontend

![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.0-6DB33F?style=flat&logo=spring-boot)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat&logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat&logo=docker)
![License](https://img.shields.io/badge/License-MIT-green)

> Full-stack e-commerce platform with product catalogue, persistent cart, order management with status tracking, and admin dashboard.

## Live Demo

| Service | URL |
|---------|-----|
| Frontend | https://shopflow.vercel.app |
| API | https://shopflow-api.onrender.com |
| API Docs (Swagger) | `GET /swagger-ui.html` |

## Features

- **Product Catalogue** — search, filter by category, pagination
- **Persistent Cart** — stored in database, survives page refresh
- **Order Flow** — PENDING → CONFIRMED → SHIPPED → DELIVERED
- **Simulated Payment** — complete checkout flow, no real provider needed
- **Admin Dashboard** — product CRUD, order management, revenue stats
- **JWT Auth** — access control per role (CUSTOMER / ADMIN)
- **Dark Theme** — slate-950 + emerald-500 throughout

## Tech Stack

**Backend**
- Java 17, Spring Boot 3.2, Spring Security, JWT (jjwt 0.11.5)
- Spring Data JPA / Hibernate
- PostgreSQL (prod) / H2 (dev)
- Docker (Render deployment)

**Frontend**
- React 18, Vite, React Router 6
- Tailwind CSS, lucide-react, react-hot-toast
- Axios with JWT interceptor

## API Endpoints

### Auth
```
POST /api/auth/register   — create account
POST /api/auth/login      — get JWT token
```

### Products (public)
```
GET /api/products         — list with pagination, search, category filter
GET /api/products/{id}    — product detail
GET /api/categories       — all categories
```

### Cart (authenticated)
```
GET    /api/cart           — get current cart
POST   /api/cart/items     — add item {productId, quantity}
PUT    /api/cart/items/{id} — update quantity
DELETE /api/cart/items/{id} — remove item
DELETE /api/cart           — clear cart
```

### Orders (authenticated)
```
POST /api/orders/checkout  — place order from cart
GET  /api/orders           — my orders (paginated)
GET  /api/orders/{num}     — order by number
```

### Admin (ADMIN role only)
```
GET    /api/admin/stats              — revenue, order counts
POST   /api/admin/products           — create product
PUT    /api/admin/products/{id}      — update product
DELETE /api/admin/products/{id}      — delete product
GET    /api/admin/orders             — all orders
PATCH  /api/admin/orders/{id}/status — update order status
```

## Getting Started

### Prerequisites

- Java 17+
- Node.js 18+
- Maven 3.9+

### Local Development

**Backend (H2 in-memory)**
```bash
cd backend
mvn spring-boot:run
# API available at http://localhost:8080
# H2 console at http://localhost:8080/h2-console
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
# Frontend at http://localhost:5173
```

**Demo Credentials**
```
Admin: admin@shopflow.io / admin123
User:  user@shopflow.io / user123
```

## Deployment

### Backend → Render (Docker)

1. Push code to GitHub
2. New Web Service → Docker runtime
3. Root Directory: leave empty (Dockerfile at root)
4. Environment variables:
```
DATABASE_URL=jdbc:postgresql://HOST:5432/postgres?user=postgres&password=XXX&sslmode=require
JWT_SECRET=your-super-secret-256-bit-key
SPRING_PROFILES_ACTIVE=prod
```

> ⚠️ Use **Session Pooler** URL from Supabase (port 5432), not Direct Connection (incompatible with IPv4).

### Frontend → Vercel

1. New Project → import repo
2. Root Directory: `frontend`
3. Framework: Vite
4. Environment variable:
```
VITE_API_URL=https://your-app.onrender.com
```

## Project Structure
```
shopflow/
├── Dockerfile                    ← root-level, Render context
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/shopflow/
│       ├── entity/               ← JPA entities
│       ├── repository/           ← Spring Data repos
│       ├── service/              ← business logic
│       ├── controller/           ← REST endpoints
│       ├── dto/                  ← request/response objects
│       ├── security/             ← JWT filter, UserDetailsService
│       └── config/               ← SecurityConfig, DataSeeder
└── frontend/
    └── src/
        ├── pages/                ← Home, Shop, Cart, Checkout, Orders, Admin
        ├── components/           ← layout, shop, cart components
        ├── store/                ← AuthContext, CartContext
        └── services/             ← Axios instance
```

## License

MIT — Abdellah El Malky
