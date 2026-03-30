import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../interface/product.interface';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input({ required: true }) product!: Product;

  // @OUTPUT → Send event back to Parent
  @Output() addToCart = new EventEmitter<Product>();

  addToCartClicked() {
    this.addToCart.emit(this.product);
  }
}