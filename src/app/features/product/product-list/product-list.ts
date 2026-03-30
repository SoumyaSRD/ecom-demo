import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { Product } from '../interface/product.interface';
import { FakeApiService } from '../../../services/fakeapi.service';
import { CartService } from '../../../services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit, OnDestroy {
  private fakeApi = inject(FakeApiService);
  private cartService = inject(CartService);

  products: Product[] = [];
  searchTerm = '';
  lastAdded = '';
  private subscription = new Subscription();

  ngOnInit() {
    this.subscription.add(
      this.fakeApi.getProducts().subscribe(data => this.products = data)
    );
  }

  addNewProduct() {
    const newProduct: Product = {
      id: Date.now(),
      title: 'New Product ' + (this.products.length + 1),
      name: 'New Product ' + (this.products.length + 1),
      price: 100,
      description: 'Newly added dummy product.',
      thumbnail: 'https://picsum.photos/id/1/600/400',
      imageUrl: 'https://picsum.photos/id/1/600/400',
      category: 'General',
      rating: 5,
      stock: 10
    };
    this.products = [...this.products, newProduct];
  }

  onAddToCart(product: any) {
    this.cartService.addToCart(product);
    this.lastAdded = product.name;
    setTimeout(() => this.lastAdded = '', 3000);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}