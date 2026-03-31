import { createReducer, on } from '@ngrx/store';
import { CartState, CartItem } from '../../core/models/cart.model';
import * as CartActions from './cart.actions';

const getInitialState = (): CartState => {
  const cartStr = localStorage.getItem('shopping_cart');
  if (cartStr) {
    try {
      const cart = JSON.parse(cartStr);
      if (cart && cart.items) {
        return {
          cart,
          isOpen: false,
          loading: false,
          error: null
        };
      }
    } catch (e) {
      console.error('Failed to parse cart from storage', e);
    }
  }
  
  return {
    cart: {
      items: [],
      total: 0,
      itemCount: 0
    },
    isOpen: false,
    loading: false,
    error: null
  };
};

export const initialState: CartState = getInitialState();

const calculateTotals = (items: CartItem[]) => {
  const total = items.reduce((sum, item) => sum + ((+item.product.price) * (+item.quantity)), 0);
  const itemCount = items.reduce((sum, item) => sum + (+item.quantity), 0);
  return { 
    total: parseFloat(total.toFixed(2)), 
    itemCount 
  };
};

export const cartReducer = createReducer(
  initialState,
  on(CartActions.addToCart, (state, { product, quantity }) => {
    const existingItemIndex = state.cart.items.findIndex(item => item.product.id === product.id);
    let newItems: CartItem[];

    if (existingItemIndex > -1) {
      // Create a completely new array and a new item object for the updated item
      newItems = state.cart.items.map((item, index) => 
        index === existingItemIndex 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      const newItem: CartItem = {
        id: Math.random().toString(36).substr(2, 9),
        product: { ...product }, // Clone product
        quantity,
        addedAt: new Date(),
        title: product.title || product.name,
        thumbnail: product.thumbnail || product.imageUrl
      };
      newItems = [...state.cart.items, newItem];
    }

    const { total, itemCount } = calculateTotals(newItems);

    return {
      ...state,
      cart: {
        items: newItems,
        total,
        itemCount
      }
    };
  }),
  on(CartActions.removeFromCart, (state, { itemId }) => {
    const newItems = state.cart.items.filter(item => item.id !== itemId);
    const { total, itemCount } = calculateTotals(newItems);
    
    return {
      ...state,
      cart: {
        items: newItems,
        total,
        itemCount
      }
    };
  }),
  on(CartActions.updateQuantity, (state, { itemId, quantity }) => {
    const newItems = state.cart.items.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    );
    const { total, itemCount } = calculateTotals(newItems);
    
    return {
      ...state,
      cart: {
        items: newItems,
        total,
        itemCount
      }
    };
  }),
  on(CartActions.decreaseQuantity, (state, { productId }) => {
    const existingItem = state.cart.items.find(item => item.product.id === productId);
    if (!existingItem) return state;

    let newItems: CartItem[];
    if (existingItem.quantity > 1) {
      newItems = state.cart.items.map(item => 
        item.product.id === productId 
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    } else {
      newItems = state.cart.items.filter(item => item.product.id !== productId);
    }

    const { total, itemCount } = calculateTotals(newItems);

    return {
      ...state,
      cart: {
        items: newItems,
        total,
        itemCount
      }
    };
  }),
  on(CartActions.clearCart, (state) => ({
    ...state,
    cart: initialState.cart
  })),
  on(CartActions.restoreCart, (state, { cart }) => {
    const items = cart.items || [];
    return {
      ...state,
      cart: {
        ...cart,
        items,
        ...calculateTotals(items)
      }
    };
  }),
  on(CartActions.toggleCart, (state) => ({
    ...state,
    isOpen: !state.isOpen
  })),
  on(CartActions.closeCart, (state) => ({
    ...state,
    isOpen: false
  })),
  on(CartActions.openCart, (state) => ({
    ...state,
    isOpen: true
  }))
);
