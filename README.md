# LibroStack

LibroStack is a modern SaaS-style digital library management platform built with React, TypeScript, Vite, and Zustand. The application provides a premium dashboard experience for managing personal book collections, favorites, reading progress, analytics, and workspace preferences with a polished UI inspired by modern productivity platforms.

The project focuses on frontend architecture, reusable component design, advanced UI/UX patterns, state management, dark mode theming, and responsive dashboard experiences.

---

## Live Demo

[https://your-vercel-url.vercel.app](https://book-management-system-omega-two.vercel.app/)

---

# Overview

LibroStack was designed as a premium frontend-focused application that simulates a real-world SaaS dashboard experience for digital library management.

The application includes:

- Modern responsive dashboard UI
- Advanced reusable component architecture
- Book management workflows
- Favorites and collections management
- Recently viewed tracking
- Analytics visualizations
- Persistent dark/light theme support
- Zustand-powered state management
- Animated drawers, modals, and dropdowns
- Professional SaaS interactions and UX polish

---

# Key Features

## Library Management

- Add new books
- Edit existing books
- Delete books
- View detailed book information
- Reading progress tracking

## Favorites System

- Add/remove favorite books
- Dedicated favorites page
- Persistent state management

## Collections Management

- Create custom collections
- Add books to collections
- Remove books from collections
- Collection statistics display

## Recently Viewed

- Automatically tracks viewed books
- Persistent recently viewed state

## Analytics Dashboard

- Reading progress insights
- Collection statistics
- Favorite tracking
- Dynamic dashboard widgets

## Modern UI/UX

- Glassmorphism modals
- Animated side drawers
- Framer Motion transitions
- Premium dashboard layouts
- Responsive design system

## Dark Mode System

- Persistent dark/light theme
- Navbar theme switching
- Settings page integration
- Fully themed dashboard experience

## Profile System

- Animated profile dropdown
- Account settings integration
- Theme controls
- Professional logout workflow

---

# Tech Stack

## Frontend

- React 19
- TypeScript
- Vite

## Styling & UI

- Tailwind CSS v4
- Framer Motion
- Lucide React Icons

## State Management

- Zustand

## Data Fetching

- React Query (TanStack Query)
- Axios

## Forms & Validation

- React Hook Form
- Zod

## Notifications

- React Hot Toast

## Routing

- React Router DOM

## Deployment

- Vercel

---

# Application Flow

1. Users access the dashboard workspace.
2. Books are fetched and displayed dynamically.
3. Users can:
   - View book details
   - Add/edit/delete books
   - Add books to favorites
   - Organize collections
   - Track reading progress
4. State is managed globally using Zustand.
5. Theme preferences persist across sessions.
6. Interactive UI components provide a premium SaaS experience.

---

# Repository Structure

```text
book-management-system/
│
├── public/
├── src/
│
├── components/
│   ├── books/
│   ├── common/
│   ├── drawers/
│   ├── layout/
│   ├── modals/
│   ├── profile/
│
├── constants/
├── pages/
├── routes/
├── services/
├── store/
├── styles/
├── types/
│
├── app.css
├── main.tsx
│
├── package.json
├── vite.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
