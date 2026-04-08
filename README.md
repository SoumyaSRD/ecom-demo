# E-commerce Application

This is a modern e-commerce application built with Angular and NgRx, designed to showcase best practices in front-end development, state management, and modular architecture.

## Features

The application provides the following key functionalities:

*   **Product Catalog**: Browse, search, and filter products by category, price range, and keywords.
*   **Product Details**: View comprehensive information for each product, including images, descriptions, ratings, and stock.
*   **Shopping Cart**: Add, update quantities, and remove items from a persistent shopping cart.
*   **User Authentication**: Secure user login and logout functionality.
*   **Order Management**: View order history and detailed information for past orders.
*   **Checkout Process**: A streamlined checkout flow for authenticated users.
*   **User Profile**: Access and manage user-specific information.
*   **Responsive Design**: Optimized for various screen sizes (desktop, tablet, mobile).
*   **Global Navigation**: A dynamic sidebar for easy navigation across different sections.

## Architecture

The project follows an enterprise-level architecture, emphasizing modularity, separation of concerns, and scalable state management using NgRx.

*   **Angular Framework**: The application is built using Angular, leveraging its component-based structure, routing, and dependency injection.
*   **NgRx State Management**: NgRx is used for predictable state management across the application.
    *   **Actions**: Describe unique events that occur in the application. Action types are centralized in `.action-type.ts` files.
    *   **Reducers**: Pure functions that handle state transitions based on dispatched actions.
    *   **Effects**: Handle side effects (e.g., API calls) and interact with external services.
    *   **Selectors**: Pure functions used to query and compose pieces of state.
*   **Modular Structure**:
    *   **`src/app/core/`**: Contains core services, guards, interceptors, and global NgRx stores (Auth, Sidebar, Cart). These modules are loaded once at application startup.
    *   **`src/app/shared/`**: Houses reusable UI components, directives, and pipes that are shared across multiple feature modules.
    *   **`src/app/features/`**: Contains lazy-loaded feature modules (e.g., `products`, `order`, `checkout`, `user`). Each feature module encapsulates its own components, routing, and feature-specific NgRx stores.

### State Management Breakdown

*   **Global Stores (`core/store`)**:
    *   **Auth**: Manages user authentication status, user data, and tokens.
    *   **Sidebar**: Controls the state (open/closed) of the application's navigation sidebar.
    *   **Cart**: Manages the shopping cart items, total, and item count.
*   **Feature Stores (`features/[feature]/store`)**:
    *   **Products**: Manages the product catalog, filters, and loading states.
    *   **Order**: Manages user orders, order history, and selected order details.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

*   Node.js (LTS version recommended)
*   npm (Node Package Manager) or Yarn
*   Angular CLI: `npm install -g @angular/cli`

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd app-practice
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    # or yarn install
    ```

### Running the Application

1.  **Start the development server**:
    ```bash
    ng serve
    ```
2.  Open your browser and navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Project Structure

```
src/
├── app/
│   ├── app.config.ts
│   ├── app.component.ts
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   ├── core/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   ├── services/
│   │   └── store/             # Global NgRx stores (Auth, Cart, Sidebar)
│   │       ├── auth/
│   │       ├── cart/
│   │       └── sidebar/
│   ├── features/              # Lazy-loaded feature modules
│   │   ├── checkout/
│   │   ├── order/             # Order feature module
│   │   │   └── store/         # Order-specific NgRx store
│   │   ├── products/          # Products feature module
│   │   │   └── store/         # Products-specific NgRx store
│   │   └── user/
│   └── shared/                # Shared components, services, modules
│       ├── components/
│       ├── services/
│       └── shared.module.ts
├── environments/
└── main.ts
```

## Further Development

To generate a new component, service, or module, you can use the Angular CLI:

```bash
ng generate component my-new-component
ng generate service my-new-service
ng generate module my-new-module
```

For more information on Angular CLI commands and development, refer to the [Angular CLI Documentation](https://angular.io/cli).
