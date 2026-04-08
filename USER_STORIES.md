# Project User Stories

This document outlines the detailed user stories for the `app-practice` e-commerce application. The application is built using Angular and NgRx for state management.

## 1. Product Browsing and Discovery

- **View Product List:**
  - As a guest or authenticated user, I want to see a comprehensive list of products on the home page so I can browse available items.
- **Search Products:**
  - As a user, I want to use a search bar to find products by name, title, or description.
- **Filter by Category:**
  - As a user, I want to filter products by their category (e.g., 'all', 'electronics', 'clothing') to narrow down my search.
- **Filter by Price:**
  - As a user, I want to set a minimum and maximum price range to find products within my budget.
- **View Product Details:**
  - As a user, I want to click on a product to view its detailed information, including price, description, images, rating, and stock availability.

## 2. Shopping Cart Management

- **Add to Cart:**
  - As a user, I want to add products to my shopping cart from the product list or the product details page.
- **View Cart Summary:**
  - As a user, I want to see a summary of my cart, including the number of items and the total price, in the header or a dedicated cart section.
- **Adjust Quantity:**
  - As a user, I want to increase or decrease the quantity of a specific item in my cart.
- **Remove from Cart:**
  - As a user, I want to remove an item entirely from my cart if I no longer wish to purchase it.
- **Persistent Cart:**
  - As a user, I want my shopping cart to be saved locally so that it persists even if I refresh the page or close the browser.
- **Open/Close Cart:**
  - As a user, I want to easily open and close the cart view (e.g., via a sidebar or modal).

## 3. Authentication and Security

- **User Login:**
  - As a registered user, I want to log in with my credentials (username/password) to access protected features like checkout and order history.
- **Secure Routes:**
  - As a guest, I should be redirected to the login page if I try to access the checkout, orders, or profile sections.
- **Session Persistence:**
  - As a logged-in user, I want my authentication token to be saved so I stay logged in across browser sessions.
- **User Logout:**
  - As a logged-in user, I want to log out of my account, which should clear my session and redirect me to the public area.

## 4. Checkout and Order Placement

- **Initiate Checkout:**
  - As an authenticated user with items in my cart, I want to proceed to the checkout page.
- **Shipping Information:**
  - As a user at checkout, I want to provide my shipping address (street, city, state, zip code, country).
- **Payment Method Selection:**
  - As a user at checkout, I want to choose a payment method for my order.
- **Order Summary:**
  - As a user at checkout, I want to see a final summary of my order, including all items, quantities, subtotal, and the total amount.
- **Place Order:**
  - As a user, I want to click a 'Place Order' button to finalize my purchase and receive an order confirmation.

## 5. Order Management

- **View Order History:**
  - As an authenticated user, I want to see a list of all my past orders, including the date, total amount, and status.
- **Order Details:**
  - As a user, I want to view the full details of any past order, including the individual items purchased and their prices.

## 6. User Profile

- **View Profile:**
  - As an authenticated user, I want to view my profile details, such as my name and other relevant information.

## 7. App Experience and Navigation

- **Responsive Design:**
  - As a user, I want the application to be fully responsive and usable on desktops, tablets, and mobile phones.
- **Navigation Sidebar:**
  - As a user, I want to toggle a sidebar for quick access to different sections of the application like 'Products', 'Orders', and 'Profile'.
- **Loading and Error Handling:**
  - As a user, I want to see clear loading states when data is being fetched and helpful error messages if something goes wrong (e.g., failed login or order placement).
