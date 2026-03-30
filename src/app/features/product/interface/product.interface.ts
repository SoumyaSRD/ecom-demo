export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    thumbnail: string;
    category: string;
    rating: number;
    stock: number;
    images?: string[];
    name?: string; // For backward compatibility
    imageUrl?: string; // For backward compatibility
}