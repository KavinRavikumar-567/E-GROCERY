# 🛍️ Yours Grocery — Minimalist Indian E-Grocery

Yours Grocery is a premium, minimalist MERN stack E-Grocery application styled in the clean, workspace-oriented aesthetic of Notion. Localized for the Indian market, it supports **Indian Rupee (₹) pricing**, **local grocery items**, and features a **live MongoDB connection** with an automatic **local JSON database fallback**.

---

## 🎨 Design Philosophy (Notion Minimalist UI)

We believe that a clean, document-like interface makes shopping simple and distraction-free:
- **Workspace Aesthetic**: Off-white (`#FBFBFA`) and dark charcoal (`#191919`) themed backgrounds.
- **Notion Typography**: High-contrast, clean system fonts (*Inter*) with 1px solid borders (`#E9E9E6`) instead of heavy shadows.
- **Notion Callouts**: Pastel-colored information blocks (`/callout` styling) for shipping notices and tips.
- **Emoji Highlights**: Notion-style category selectors and tags.

---

## ✨ Features

### 🛒 1. Dynamic Shopping Cart & Slide-Out Drawer
- Slide-in right panel with real-time subtotal, shipping cost computations, and item adjustments.
- **Smart Delivery Alerts**: Alerts notify customers how much more to add to their cart to unlock free delivery (Threshold: `₹500.00`, standard delivery fee: `₹50.00`).

### ⚙️ 2. Admin Control Panel / Workspace
- **📦 Inventory Dashboard**: Complete CRUD (Create, Read, Update, Delete) capability. Admins can add new Indian products (e.g. paneer, Dal, ghee), edit stock counts, or update pricing.
- **🧾 Customer Order Fulfillments**: A live list of customer invoices where admins can update order statuses (`Pending` ➜ `Processing` ➜ `Shipped` ➜ `Delivered`).

### ✍️ 3. Checkout Receipt & Confirmation
- Full billing page asking for shipping addresses and payment options (Credit Card or Cash on Delivery).
- Successful checkouts automatically decrement the database stock levels, clear the cart, and display a receipt showing the Order ID and items purchased.

### 🌙 4. Dark Theme Toggle
- A seamless theme switch that matches Notion’s official dark mode. Keeps user choice persistent using `localStorage`.

### 🔌 5. Auto-Database Fallback (Zero Setup Required)
- Connects to your live MongoDB Cluster using the connection string in your `.env` file.
- **IP Firewall Fallback**: If the MongoDB connection fails (or your IP is not whitelisted), the backend **automatically redirects** all database actions to `backend/db-fallback.json` locally. The app remains 100% operational in your browser!

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Vanilla CSS (Custom tokens)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM) / Local JSON Fallback
- **Utility**: Cors, Dotenv, Concurrently

---

## 🚀 Getting Started

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 2. Installation
Clone the repository and install all dependencies:
```bash
# Install dependencies in root, frontend, and backend
npm run install-all
```

### 3. Environment Variables
Create a `.env` file in the `backend` directory (already configured locally):
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/quickbasket
PORT=5000
```

### 4. Running the Servers
Start both the React development server and Express API concurrently:
```bash
# Start backend (Port 5000)
node backend/server.js

# Start frontend (Port 5173)
cd frontend
npx vite
```

---

## 🔑 Demo Access Credentials

To test the admin features, click **Sign In** in the top navbar and log in:

| Role | Email Address | Password |
| :--- | :--- | :--- |
| **👑 Admin** | `admin@yoursgrocery.com` | `adminpassword` |
| **👤 Guest** | `guest@yoursgrocery.com` | `guestpassword` |

---

## 📁 Directory Structure

```text
├── backend/
│   ├── routes/                # Express API Route Handlers (auth, products, orders)
│   ├── db.js                  # Database adapter (MongoDB Mongoose + JSON fallback)
│   ├── server.js              # Express Entry Point
│   └── db-fallback.json       # Local database backup (automatic fallback)
├── frontend/
│   ├── public/                # Static assets (product photographs)
│   ├── src/
│   │   ├── components/        # Reusable React components (Navbar, CartSidebar, ProductCard)
│   │   ├── pages/             # Page components (Home, Checkout, Admin)
│   │   ├── App.jsx            # Main Router & Global State Orchestrator
│   │   ├── index.css          # Design system & Notion CSS tokens
│   │   └── main.jsx           # Mounting React DOM
│   └── vite.config.js
└── package.json               # Monorepo scripts
```
