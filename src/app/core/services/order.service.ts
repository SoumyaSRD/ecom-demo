import { Injectable, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Order, CreateOrderRequest } from '../models/order.model';
import { CartItem } from '../models/cart.model';
import { ApiClientService } from './api-client.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiClient = inject(ApiClientService);
  private orders: Order[] = [];

  createOrder(cartItems: CartItem[], shippingAddress: any, paymentMethod: string): Observable<Order> {
    const orderRequest: CreateOrderRequest = {
      items: cartItems.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.product.price
      })),
      shippingAddress,
      paymentMethod
    };

    // Mock API call - replace with real API call
    const newOrder: Order = {
      id: 'ORD-' + Date.now(),
      userId: 1, // Get from auth service
      items: cartItems.map(item => ({
        id: 'OI-' + Date.now() + '-' + item.product.id,
        productId: item.product.id,
        productName: item.product.name || (item.product as any).title,
        productImage: item.product.imageUrl || (item.product as any).thumbnail,
        quantity: item.quantity,
        price: item.product.price,
        totalPrice: item.product.price * item.quantity
      })),
      totalAmount: cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
      status: 'pending',
      createdAt: new Date(),
      shippingAddress: {
        street: shippingAddress.address || shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state,
        zipCode: shippingAddress.zip || shippingAddress.zipCode,
        country: shippingAddress.country
      },
      paymentMethod
    };

    this.orders.push(newOrder);
    return of(newOrder).pipe(delay(1000)); // Simulate API delay
  }

  getOrders(): Observable<Order[]> {
    // If no orders exist, create some mock orders for the current user
    if (this.orders.length === 0) {
      this.generateMockOrders();
    }
    return of(this.orders).pipe(delay(500));
  }

  private generateMockOrders(): void {
    const mockOrders: Order[] = [
      {
        id: 'ORD-12345',
        userId: 1,
        items: [
          {
            id: 'OI-1',
            productId: 1,
            productName: 'Wireless Headphones',
            productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
            quantity: 1,
            price: 99.99,
            totalPrice: 99.99
          }
        ],
        totalAmount: 99.99,
        status: 'delivered',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        shippingAddress: { street: '123 Main St', city: 'Tech City', state: 'CA', zipCode: '90210', country: 'USA' },
        paymentMethod: 'Credit Card'
      },
      {
        id: 'ORD-67890',
        userId: 1,
        items: [
          {
            id: 'OI-2',
            productId: 2,
            productName: 'Smartphone Case',
            productImage: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=200',
            quantity: 2,
            price: 25.00,
            totalPrice: 50.00
          }
        ],
        totalAmount: 50.00,
        status: 'shipped',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        shippingAddress: { street: '123 Main St', city: 'Tech City', state: 'CA', zipCode: '90210', country: 'USA' },
        paymentMethod: 'PayPal'
      }
    ];
    this.orders = mockOrders;
  }

  getOrderById(id: string): Observable<Order | null> {
    const order = this.orders.find(o => o.id === id);
    return of(order || null).pipe(delay(300));
  }

  updateOrderStatus(id: string, status: Order['status']): Observable<Order | null> {
    const orderIndex = this.orders.findIndex(o => o.id === id);
    if (orderIndex !== -1) {
      this.orders[orderIndex].status = status;
      return of(this.orders[orderIndex]).pipe(delay(300));
    }
    return of(null).pipe(delay(300));
  }
}
