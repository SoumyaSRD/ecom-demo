import { createAction, props } from '@ngrx/store';
import { Order } from '../../../core/models/order.model';
import {
  LOAD_ORDERS,
  LOAD_ORDERS_SUCCESS,
  LOAD_ORDERS_FAILURE,
  LOAD_ORDER_BY_ID,
  LOAD_ORDER_BY_ID_SUCCESS,
  LOAD_ORDER_BY_ID_FAILURE
} from './order.action-type';

export const loadOrders = createAction(LOAD_ORDERS);

export const loadOrdersSuccess = createAction(
  LOAD_ORDERS_SUCCESS,
  props<{ orders: Order[] }>()
);

export const loadOrdersFailure = createAction(
  LOAD_ORDERS_FAILURE,
  props<{ error: string }>()
);

export const loadOrderById = createAction(
  LOAD_ORDER_BY_ID,
  props<{ id: string }>()
);

export const loadOrderByIdSuccess = createAction(
  LOAD_ORDER_BY_ID_SUCCESS,
  props<{ order: Order }>()
);

export const loadOrderByIdFailure = createAction(
  LOAD_ORDER_BY_ID_FAILURE,
  props<{ error: string }>()
);

