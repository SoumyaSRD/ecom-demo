export interface Review {
  id?: number;
  userId: number;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  title: string;
  name?: string; // For backward compatibility
  price: number;
  description: string;
  thumbnail: string;
  imageUrl?: string; // For backward compatibility
  category: string;
  rating: number;
  stock: number;
  images?: string[];
  reviews?: Review[];
}

export interface ProductFilter {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  error: string | null;
  filter: ProductFilter;
  image?: string;
}
