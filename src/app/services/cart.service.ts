import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../features/product/interface/product.interface';

export interface CartItem {
    product: Product;
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems: Map<number, CartItem> = new Map();
    private cartSubject = new BehaviorSubject<CartItem[]>([]);
    public cart$ = this.cartSubject.asObservable();

    addToCart(product: Product) {
        const existing = this.cartItems.get(product.id);
        if (existing) {
            this.cartItems.set(product.id, { product, quantity: existing.quantity + 1 });
        } else {
            this.cartItems.set(product.id, { product, quantity: 1 });
        }
        this.updateCart();
    }

    incQty(id: number) {
        const entry = this.cartItems.get(id);
        if (entry) {
            this.cartItems.set(id, { ...entry, quantity: entry.quantity + 1 });
            this.updateCart();
        }
    }

    decQty(id: number) {
        const entry = this.cartItems.get(id);
        if (entry) {
            if (entry.quantity > 1) {
                this.cartItems.set(id, { ...entry, quantity: entry.quantity - 1 });
            } else {
                this.cartItems.delete(id);
            }
            this.updateCart();
        }
    }

    removeItem(id: number) {
        this.cartItems.delete(id);
        this.updateCart();
    }

    private updateCart() {
        this.cartSubject.next(Array.from(this.cartItems.values()));
    }

    getCartTotal(): number {
        return Array.from(this.cartItems.values()).reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    }

    getCartCount(): number {
        return Array.from(this.cartItems.values()).reduce((acc, item) => acc + item.quantity, 0);
    }
}