import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { OrderService } from '../../../core/services/order.service';
import * as OrderActions from './order.actions';

@Injectable()
export class OrderEffects {
  private actions$ = inject(Actions);
  private orderService = inject(OrderService);

  loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.loadOrders),
      mergeMap(() =>
        this.orderService.getOrders().pipe(
          map(orders => OrderActions.loadOrdersSuccess({ orders })),
          catchError(error => of(OrderActions.loadOrdersFailure({ error: error.message })))
        )
      )
    )
  );

  loadOrderById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.loadOrderById),
      mergeMap(({ id }) =>
        this.orderService.getOrderById(id).pipe(
          map(order => {
            if (order) return OrderActions.loadOrderByIdSuccess({ order });
            return OrderActions.loadOrderByIdFailure({ error: 'Order not found' });
          }),
          catchError(error => of(OrderActions.loadOrderByIdFailure({ error: error.message })))
        )
      )
    )
  );
}

