import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductFilter } from '../../../../core/models/product.model';

@Component({
  selector: 'app-search-filter',
  standalone: false,
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.css'
})
export class SearchFilterComponent {
  @Input() categories: string[] = [];
  @Input() currentFilter: ProductFilter = {};

  @Output() search = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<ProductFilter>();
  @Output() clearFilter = new EventEmitter<void>();

  searchTerm: string = '';
  selectedCategory: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  onSearch(): void {
    this.search.emit(this.searchTerm);
  }

  onFilterSubmit(): void {
    const filter: ProductFilter = {
      search: this.searchTerm || undefined,
      category: this.selectedCategory || undefined,
      minPrice: this.minPrice || undefined,
      maxPrice: this.maxPrice || undefined
    };

    this.filterChange.emit(filter);
  }

  onClearFilter(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.clearFilter.emit();
  }

  onPriceInput(type: 'min' | 'max', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const numValue = value ? Number(value) : null;

    if (type === 'min') {
      this.minPrice = numValue;
    } else {
      this.maxPrice = numValue;
    }
  }
}
