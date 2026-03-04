# ShopFlow — E-Commerce REST API + Frontend

![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.0-6DB33F?style=flat&logo=spring-boot)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat&logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat&logo=docker)
![License](https://img.shields.io/badge/License-MIT-green)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-shopflow--lovat.vercel.app-10b981?style=flat&logo=vercel)](https://shopflow-lovat.vercel.app)

Full-stack e-commerce platform with product catalogue, persistent cart, order management with status tracking, and admin dashboard.

## Live Demo

**[https://shopflow-lovat.vercel.app](https://shopflow-lovat.vercel.app)**

---

## Features

- **Product Catalogue** — search, filter by category, pagination
- **Persistent Cart** — stored in database, survives page refresh
- **Order Flow** — PENDING → CONFIRMED → SHIPPED → DELIVERED
- **Simulated Payment** — complete checkout flow, no real provider needed
- **Admin Dashboard** — product CRUD, order management, revenue stats
- **JWT Auth** — access control per role (CUSTOMER / ADMIN)
- **Dark Theme** — slate-950 + emerald-500 throughout

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Backend | Java 17, Spring Boot 3.2, Spring Security, JWT (jjwt 0.11.5) |
| ORM | Spring Data JPA / Hibernate |
| Database | PostgreSQL (Supabase prod, H2 dev) |
| Frontend | React 18, Vite, React Router 6, Tailwind CSS |
| Deployment | Render (Docker) + Vercel |

---

## Getting Started

### Backend
```bash
cd backend
mvn spring-boot:run
# API available at http://localhost:8080
# H2 console at http://localhost:8080/h2-console
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:8080
npm run dev
# Frontend at http://localhost:5173
```

### Demo Credentials
```
Admin: admin@shopflow.io / admin123
User:  user@shopflow.io  / user123
```

---

## API Endpoints
```
POST /api/auth/register
POST /api/auth/login

GET  /api/products
GET  /api/products/{id}
GET  /api/categories

GET    /api/cart
POST   /api/cart/items
PUT    /api/cart/items/{id}
DELETE /api/cart/items/{id}
DELETE /api/cart

POST /api/orders/checkout
GET  /api/orders
GET  /api/orders/{orderNumber}

GET    /api/admin/stats
POST   /api/admin/products
PUT    /api/admin/products/{id}
DELETE /api/admin/products/{id}
GET    /api/admin/orders
PATCH  /api/admin/orders/{id}/status
```

---

## Deployment

### Backend (Render — Docker)
```
DATABASE_URL=jdbc:postgresql://HOST:5432/postgres?user=postgres&password=XXX&sslmode=require
JWT_SECRET=your-super-secret-256-bit-key
SPRING_PROFILES_ACTIVE=prod
```

> Use the Session Pooler URL from Supabase (port 5432), not Direct Connection.

### Frontend (Vercel)
```
VITE_API_URL=https://your-app.onrender.com
```

---

## Project Structure
```
shopflow/
├── Dockerfile
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/shopflow/
│       ├── entity/
│       ├── repository/
│       ├── service/
│       ├── controller/
│       ├── dto/
│       ├── security/
│       └── config/
└── frontend/
    └── src/
        ├── pages/
        ├── components/
        ├── store/
        └── services/
```

---

## Author

**Abdellah El Malky** — Full-Stack Developer (Java/Spring Boot + React)  
abdel.elmalky@gmail.com  
[github.com/Abdellah-EL-malky](https://github.com/Abdellah-EL-malky)
