# 🛍️ Product Explorer

A mini e-commerce app built with **React (functional components + hooks)**. It fetches products from the public [DummyJSON API](https://dummyjson.com/products).

**Live demo:** _add your Vercel/Netlify link here_

## Features
- Product list as cards, with **loading** and **error** states
- **Debounced search (500ms)** using a custom `useDebounce` hook
- **Category filter** (works together with search)
- **Product detail page** with a dynamic route `/product/:id` (React Router)
- **Cart** built with Context API + `useReducer` (add, remove, update quantity, clear)
- Navbar shows the **total item count**
- Cart is **persisted in localStorage** (survives refresh)

## Tech stack
React 18, React Router v6, Vite, plain CSS

## Setup
```bash
git clone <your-repo-url>
cd product-explorer
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
```

## Folder structure
```
src/
├── components/   Navbar, ProductCard, SearchBar, CategoryFilter, CartItem, Loader, ErrorMessage
├── context/      CartContext.jsx   (reducer + provider + useCart hook)
├── hooks/        useDebounce.js, useFetch.js
├── pages/        Home, ProductDetail, Cart, NotFound
├── App.jsx       routes
└── main.jsx      entry (BrowserRouter + CartProvider)
```

## How it works
- **useDebounce(value, delay)** – waits until `value` stops changing for `delay` ms; cleanup of `useEffect` cancels the previous timer.
- **useFetch(url)** – returns `{ data, loading, error }`; uses `AbortController` to cancel stale requests.
- **CartContext** – `cartReducer` handles `ADD`, `REMOVE`, `UPDATE_QTY`, `CLEAR`. A lazy initializer loads the cart from localStorage; a `useEffect` saves it on every change.
- **Search + filter** – search calls the API (`/products/search?q=`) using the debounced value; category filtering is applied on the fetched list.

## Screenshots
| Home | Detail | Cart |
|---|---|---|
| ![Home](screenshots/home.png) | ![Detail](screenshots/detail.png) | ![Cart](screenshots/cart.png) |

_(Take these yourself and put them in a `screenshots/` folder.)_

## Deployment
- **Vercel:** import the GitHub repo → framework preset Vite → Deploy (`vercel.json` handles route refresh).
- **Netlify:** build command `npm run build`, publish directory `dist` (`public/_redirects` handles route refresh).
