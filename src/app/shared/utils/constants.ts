export const APP_CONSTANTS = {
  API: {
    TIMEOUT: 10000,
    RETRY_ATTEMPTS: 3
  },
  
  STORAGE: {
    TOKEN_KEY: 'auth_token',
    USER_KEY: 'user_data',
    CART_KEY: 'shopping_cart'
  },
  
  ROUTES: {
    AUTH: '/auth',
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PRODUCTS: '/products',
    PRODUCT_DETAIL: '/products/:id',
    CART: '/cart',
    CHECKOUT: '/checkout',
    PROFILE: '/profile',
    ORDERS: '/orders'
  },
  
  VALIDATION: {
    MIN_PASSWORD_LENGTH: 8,
    MAX_PASSWORD_LENGTH: 128,
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 50
  },
  
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 12,
    MAX_PAGE_SIZE: 50
  },
  
  CART: {
    MAX_QUANTITY: 99,
    MIN_QUANTITY: 1
  },
  
  UI: {
    DEBOUNCE_TIME: 300,
    TOAST_DURATION: 3000,
    LOADING_DELAY: 200
  }
};

export const ERROR_MESSAGES = {
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION: 'Please check your input and try again.',
  UNKNOWN: 'An unexpected error occurred.'
};

export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  REGISTER: 'Registration successful!',
  LOGOUT: 'You have been logged out.',
  CART_UPDATED: 'Cart updated successfully!',
  ITEM_ADDED: 'Item added to cart!',
  ITEM_REMOVED: 'Item removed from cart.',
  PROFILE_UPDATED: 'Profile updated successfully!'
};
