import Product, { IProductDocument } from '../models/Product';
import { BaseRepository } from './base.repository';

export class ProductRepository extends BaseRepository<IProductDocument> {
  constructor() {
    super(Product);
  }

  async searchProducts(query: string): Promise<IProductDocument[]> {
    return await this.model.find({ $text: { $search: query } }).exec();
  }

  async getCategories(): Promise<string[]> {
    return await this.model.distinct('category').exec();
  }

  async findByCategory(category: string): Promise<IProductDocument[]> {
    return await this.model.find({ category }).exec();
  }
}
