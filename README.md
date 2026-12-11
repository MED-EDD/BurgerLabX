# BurgerLabX

A community-driven burger laboratory where users create burgers and the community votes for the best creations. University Computer Science project — frontend prototype built with React and TypeScript.

**Concept:** *Create the burger everyone will love.*

## Tech Stack

- **React** (functional components)
- **TypeScript**
- **Vite**
- **Custom CSS** (CSS modules + global styles)
- **Framer Motion** (burger builder animations)

No UI component libraries, Redux, React Router, or Next.js.


## Development Guidelines

This project follows simple, student-friendly frontend practices:

- Prefer readability and simplicity over advanced patterns
- Use functional components, TypeScript, `useState`, `useEffect`, and props
- Avoid Redux, complex state libraries, and over-abstraction
- Keep components small with a single responsibility
- UI should look modern and professional

Full rules are saved in `.cursor/rules/frontend-standards.mdc` for future development.

## Getting Started

### Prerequisites

- Node.js 18+ (tested with Node 22)
- npm

### Install and run

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Other commands

```bash
cd frontend
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run linter
```

## Project Structure

```
frontend/src/
├── components/       # Reusable UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   ├── ProductCard.tsx
│   ├── ProductList.tsx
│   ├── IngredientSelector.tsx
│   ├── BurgerPreview.tsx
│   ├── PriceSummary.tsx
│   ├── BurgerOfTheWeek.tsx
│   ├── CommunityBurgerCard.tsx
│   ├── WhyBurgerLabX.tsx
│   └── StarRating.tsx
├── pages/            # View components (switched by App state)
│   ├── HomePage.tsx
│   ├── MenuPage.tsx
│   ├── BurgerBuilderPage.tsx
│   ├── CartPage.tsx
│   ├── LoginPage.tsx
│   ├── UserProfilePage.tsx
│   └── AdminDashboardPage.tsx
├── data/             # Temporary data (replaceable with API)
│   ├── products.ts
│   ├── ingredients.ts
│   └── communityBurgers.ts
├── types/            # TypeScript interfaces
│   ├── Product.ts
│   ├── Ingredient.ts
│   ├── CommunityBurger.ts
│   ├── Cart.ts
│   ├── User.ts
│   └── Page.ts
├── services/         # API layer (prepared for Spring Boot)
│   └── api.ts
└── styles/           # Global CSS and layout styles
```

## Views (useState navigation)

Navigation is handled in `App.tsx` with `useState` (`currentPage`) and `onNavigate` callbacks. No React Router.

| Page ID   | Component           | Description                          |
|-----------|---------------------|--------------------------------------|
| `home`    | Home                | Hero, burger of the week, community grid |
| `menu`    | Menu                | Product list with add to cart        |
| `builder` | Burger Builder      | Customize burger with live pricing   |
| `cart`    | Cart                | Cart items, quantity, checkout       |
| `login`   | Login               | Login form (POST ready for backend)  |
| `profile` | User Profile        | Customer account and order history   |
| `admin`   | Admin Dashboard     | Admin product and order management   |

## Features

### Homepage
- Full-screen hero with community-focused messaging
- Burger of the Week spotlight
- Top 6 community burgers grid with ratings and likes
- Why BurgerLabX feature cards

### Burger Builder
- Select bread, meat, cheese, sauces, and extras
- Price updates dynamically with React state
- Visual burger preview built from selected layers
- Sibling components communicate through the parent page via props

### Shopping Cart
- Add products from Menu
- Add custom burgers from the Builder
- Update quantity, remove items, see total price
- Toast feedback when items are added, removed, or cart is cleared

### User Feedback
A simple toast notification appears when:
- A product is added to the cart
- An item is removed from the cart
- The cart is cleared
- Checkout is clicked (placeholder message until backend exists)

## State Management

- **App state** — current page, cart, user, and toast feedback (`useState` in `App.tsx`)
- **Props / callbacks** — shared data and navigation passed to child views
- **Local state** — form inputs and burger builder selections (`useState`)

## Backend Integration (Future)

This repository is currently **frontend-only**.

`frontend/src/services/api.ts` keeps the API method contracts as placeholders (they throw until a backend is wired). No live HTTP calls are made.

Planned integration points:
- Login authentication
- Fetch products and ingredients from API
- Submit orders on checkout
- Load user profile and order history
- Admin product and order management

## Design

- **Style:** Premium futuristic burger laboratory
- **Colors:** White, light gray, dark gray
- **Accents:** Orange (actions), green (fresh), red (spicy/special)

## Authors

University Computer Science Project
