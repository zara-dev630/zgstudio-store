# ZGStudio — Full-Stack E-Commerce Platform

A production-deployed online store for fashion apparel, accessories, jewelry, bags, and digital products — built from scratch with a custom admin dashboard, AI-powered customer support, and a polished mobile-first design.

**Live Demo:** [zgstudio-store.vercel.app](https://zgstudio-store.vercel.app)

---

## Key Features

- **Product Catalog** — Filterable by category (Fashion, Accessories, Jewelry, Bags, Digital, Bundles), search, and tags (New Arrivals, Best Sellers)
- **Product Detail Pages** — Image gallery, size/color selectors, customer reviews with star ratings
- **Cart & Checkout** — Slide-in mini-cart after adding items, full cart page, Cash on Delivery checkout flow
- **User Authentication** — JWT-based registration, login, email verification, password reset
- **Wishlist** — Save products for later with animated heart toggle
- **Order Tracking** — Users can view order history and status from their dashboard
- **Admin Dashboard** — Full CRUD for products, orders, customers, and reviews with role-based access control
- **AI Chat Assistant** — Gemini-powered customer support with smart fallback chain across multiple models for reliability
- **"Build Your Look"** — Interactive outfit customization tool with 3D canvas
- **"Styled by Me"** — Community outfit showcase gallery
- **Mobile-Responsive Design** — Touch-friendly UI (44px+ tap targets), slide-in panels, responsive typography, and adapted layouts for all screen sizes

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, Vite 8, TailwindCSS 4, Framer Motion, React Router 7, Zustand, Axios, Lucide Icons, Anime.js |
| **Backend** | Node.js, Express 5, Mongoose 9, bcryptjs,jsonwebtoken, Nodemailer |
| **Database** | MongoDB Atlas (cloud-hosted) |
| **AI** | Google Gemini API with multi-model fallback chain |
| **Auth** | JWT tokens, HTTP-only cookies, email verification via Gmail SMTP |
| **Deployment** | Vercel (serverless functions + static hosting), MongoDB Atlas |

---

## Screenshots

> _Add screenshots here showing: homepage, shop page, product detail, cart/checkout, admin dashboard, and AI chat in action._

```
![Homepage](screenshots/homepage.png)
![Shop](screenshots/shop.png)
![Product Detail](screenshots/product-detail.png)
![Admin Dashboard](screenshots/admin.png)
```

---

## Local Setup

### Prerequisites

- Node.js >= 20
- MongoDB Atlas account (or local MongoDB instance)
- Google Gemini API key (for AI chat feature)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/zgstudio-store.git
cd zgstudio-store

# Install backend dependencies
npm install

# Install frontend dependencies
npm install --prefix frontend
```

### Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```
MONGODB_URI
JWT_SECRET
GEMINI_API_KEY
EMAIL_HOST
EMAIL_PORT
EMAIL_USER
EMAIL_PASS
CLIENT_URL
```

### Running Locally

```bash
# Start the backend (from the project root)
node backend/server.js

# In a separate terminal, start the frontend
npm run dev --prefix frontend
```

The frontend runs on `http://localhost:5173` and proxies API requests to the backend.

---

## Project Structure

```
zgstudio-store/
├── api/
│   └── index.js              # Vercel serverless entry point (wraps Express app)
├── backend/
│   ├── app.js                # Express app setup, middleware, route mounting
│   ├── server.js             # Local development server
│   ├── controllers/          # Business logic (auth, products, orders, AI, admin, reviews, wishlist)
│   ├── middleware/            # JWT auth & admin role verification
│   ├── models/               # Mongoose schemas (User, Product, Order, Review)
│   ├── routes/               # Express route definitions
│   └── seedData.js           # Database seeder with product catalog
├── frontend/
│   └── src/
│       ├── components/       # Reusable UI (Header, Footer, MiniCart, AI Chat, Button)
│       ├── context/          # React context (Cart state management)
│       ├── pages/            # 14 page components (Home, Shop, Product Detail, Cart, Checkout, Admin, etc.)
│       ├── data/             # Static product data and image URLs
│       └── lib/              # Axios API instance configuration
├── vercel.json               # Deployment config (rewrites, build settings, function limits)
└── package.json              # Root package with backend dependencies
```

---

## Challenges & What I Learned

**Serverless Architecture**
Deploying a traditional Express/MongoDB backend to Vercel's serverless functions required restructuring the app into a single exported handler (`api/index.js`) while keeping the codebase organized as a standard Node.js application for local development. Understanding cold starts, function duration limits, and the differences between serverless and persistent servers was a key learning experience.

**API Fallback Strategies for Reliability**
The AI chat assistant initially depended on a single Gemini model. When that model hit daily quota limits (429 errors), the entire feature broke. I implemented a multi-model fallback chain that tries four different Gemini models in sequence, each with independent quotas. This turned a single point of failure into a resilient system — and the fallback models actually turned out to be faster.

**Full CRUD Admin Panel**
Building a complete admin dashboard with role-based access control taught me the importance of middleware-level security. Every admin endpoint is protected by both authentication and authorization middleware, ensuring regular users can never access admin routes even by manually crafting API requests.

**Mobile-First Responsive Design**
 retrofitting a desktop-designed UI for mobile required more than just adding media queries. I reworked touch targets to meet the 44px minimum, restructured layouts from side-by-side to stacked on small screens, and created slide-in panels (mini-cart, mobile menu) that feel native on touch devices while preserving the desktop experience.

**Real-Time State Management**
Keeping the cart, wishlist, and user authentication state synchronized across multiple pages — while persisting to localStorage — taught me the trade-offs between React Context for simple shared state versus more complex state management solutions.

---

## License

This project is private and not open for reuse.
