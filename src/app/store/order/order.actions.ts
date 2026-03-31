import { createAction, props } from '@ngrx/store';
import { Order } from '../../core/models/order.model';

export const loadOrders = createAction('[Order] Load Orders');

export const loadOrdersSuccess = createAction(
  '[Order] Load Orders Success',
  props<{ orders: Order[] }>()
);

export const loadOrdersFailure = createAction(
  '[Order] Load Orders Failure',
  props<{ error: string }>()
);

export const loadOrderById = createAction(
  '[Order] Load Order By Id',
  props<{ id: string }>()
);

export const loadOrderByIdSuccess = createAction(
  '[Order] Load Order By Id Success',
  props<{ order: Order }>()
);

export const loadOrderByIdFailure = createAction(
  '[Order] Load Order By Id Failure',
  props<{ error: string }>()
);
