import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Order, CreateOrderRequest } from '../models/order.model';
import { CartItem } from '../models/cart.model';
import { ApiClientService } from './api-client.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiClient = inject(ApiClientService);

  createOrder(cartItems: CartItem[], shippingAddress: any, paymentMethod: string): Observable<Order> {
    const orderRequest = {
      items: cartItems.map(item => ({
        productId: item.product.id,
        productName: item.product.title || item.product.name,
        productImage: item.product.thumbnail || item.product.imageUrl,
        quantity: item.quantity,
        price: item.product.price,
        totalPrice: item.product.price * item.quantity
      })),
      totalAmount: cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
      shippingAddress: {
        street: shippingAddress.address || shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state,
        zipCode: shippingAddress.zip || shippingAddress.zipCode,
        country: shippingAddress.country
      },
      paymentMethod
    };

    return this.apiClient.post<Order>('/orders', orderRequest);
  }

  getOrders(): Observable<Order[]> {
    return this.apiClient.get<Order[]>('/orders');
  }

  getOrderById(id: string): Observable<Order> {
    return this.apiClient.get<Order>(`/orders/${id}`);
  }

  updateOrderStatus(id: string, status: Order['status']): Observable<Order> {
    return this.apiClient.put<Order>(`/orders/${id}/status`, { status });
  }
}
