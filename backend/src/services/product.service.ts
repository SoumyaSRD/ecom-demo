import { ProductRepository } from '../repositories/product.repository';
import { IProductDocument } from '../models/Product';

export class ProductService {
  private productRepository: ProductRepository;

  constructor() {
    this.productRepository = new ProductRepository();
  }

  async getAllProducts(): Promise<any> {
    const products = await this.productRepository.findAll();
    return { products, total: products.length, skip: 0, limit: products.length };
  }

  async getProductById(id: string): Promise<IProductDocument | null> {
    return await this.productRepository.findById(id);
  }

  async searchProducts(query: string): Promise<any> {
    const products = await this.productRepository.searchProducts(query);
    return { products, total: products.length };
  }

  async getCategories(): Promise<string[]> {
    return await this.productRepository.getCategories();
  }

  async getProductsByCategory(category: string): Promise<any> {
    const products = await this.productRepository.findByCategory(category);
    return { products, total: products.length };
  }

  async addProduct(productData: any): Promise<IProductDocument> {
    return await this.productRepository.create(productData);
  }
}
