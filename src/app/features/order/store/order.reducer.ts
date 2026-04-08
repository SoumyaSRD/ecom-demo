import { createReducer, on } from '@ngrx/store';
import { Order } from '../../../core/models/order.model';
import * as OrderActions from './order.actions';

export interface OrderState {
  orders: Order[];
  selectedOrder: Order | null;
  loading: boolean;
  error: string | null;
}

export const initialState: OrderState = {
  orders: [],
  selectedOrder: null,
  loading: false,
  error: null
};

export const orderReducer = createReducer(
  initialState,
  on(OrderActions.loadOrders, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(OrderActions.loadOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders,
    loading: false
  })),
  on(OrderActions.loadOrdersFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  })),
  on(OrderActions.loadOrderById, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(OrderActions.loadOrderByIdSuccess, (state, { order }) => ({
    ...state,
    selectedOrder: order,
    loading: false
  })),
  on(OrderActions.loadOrderByIdFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  }))
);

