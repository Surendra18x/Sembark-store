# Sembark Store

A basic e-commerce web application built with React, TypeScript, Vite, and Tailwind CSS.

## Features
- **Home Page**: Displays a grid of products fetched from Platzi Fake Store API.
- **Product Detail**: View detailed information about a product.
- **Category Filter**: Filter products by category (refetched via API).
- **Cart Management**: Add items to cart, view total value and item count.
- **State Management**: Uses a React Context API.
- **Persistence**: Cart state is persisted using `localStorage`.
- **E2E Testing**: Cypress setup for basic flow testing.
- **Responsiveness**: Mobile-friendly design using Tailwind and some inline styles.

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd Sembark-Store
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Run E2E tests**:
   ```bash
   npx cypress run
   ```

## Assumptions & Limitations
- **Navigation**: Implemented full navigation between Home, Detail, and Cart pages to ensure a functional user experience.
- **Remove from Cart**: Included a remove button in the cart for better usability.
- **Cart Data**: The detail page fetches data from the already loaded products in the context to avoid redundant API calls.

## Technical Stack
- **Framework**: React 19 (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0 + Inline CSS
- **State**: Context API
- **Routing**: React Router 7
- **Testing**: Cypress
