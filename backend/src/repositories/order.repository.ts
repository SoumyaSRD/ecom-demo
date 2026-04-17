import Order, { IOrderDocument } from '../models/Order';
import { BaseRepository } from './base.repository';
import { Types } from 'mongoose';

export class OrderRepository extends BaseRepository<IOrderDocument> {
  constructor() {
    super(Order);
  }

  async findByUserId(userId: string | Types.ObjectId): Promise<IOrderDocument[]> {
    return await this.model.find({ userId }).sort({ createdAt: -1 }).exec();
  }

  async findAllOrders(): Promise<IOrderDocument[]> {
    return await this.model.find({}).sort({ createdAt: -1 }).exec();
  }
}
