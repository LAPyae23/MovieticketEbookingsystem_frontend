# Celestix Booking UI

The frontend for Celestix, a movie ticket booking system. Customers can browse movies, pick showtimes and seats, and order food. Admins can manage movies, theaters, showtimes, bookings, and refunds.

**Live demo:** https://celestix-demo.vercel.app (runs on sample data from the `demo` branch)

## Features

- **Discovery:** now showing and coming soon lists, search, and genre filters
- **Booking:** showtime selection, a seat map with price tiers, and checkout
- **Food and combos:** order snacks alongside tickets
- **Profile:** upcoming bookings, history, food orders, and refund requests
- **Admin dashboard:** manage movies, genres, food, showtimes, theaters, seat pricing, bookings, and refunds

## Tech stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, and TanStack Query.

## Run locally

This app needs a running Celestix API. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL`, then run:

```bash
npm install --legacy-peer-deps
npm run dev
```
