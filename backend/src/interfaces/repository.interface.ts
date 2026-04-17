import { FilterQuery, UpdateQuery, Types } from 'mongoose';

export interface IBaseRepository<T> {
  create(item: Partial<T>): Promise<T>;
  findAll(filter?: FilterQuery<T>): Promise<T[]>;
  findById(id: string | Types.ObjectId): Promise<T | null>;
  findOne(filter: FilterQuery<T>): Promise<T | null>;
  update(id: string | Types.ObjectId, item: UpdateQuery<T>): Promise<T | null>;
  delete(id: string | Types.ObjectId): Promise<boolean>;
}
