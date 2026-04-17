import User, { IUserDocument } from '../models/User';
import { BaseRepository } from './base.repository';

export class UserRepository extends BaseRepository<IUserDocument> {
  constructor() {
    super(User);
  }

  async findByUsername(username: string): Promise<IUserDocument | null> {
    return await this.model.findOne({ username }).exec();
  }

  async findByEmail(email: string): Promise<IUserDocument | null> {
    return await this.model.findOne({ email }).exec();
  }
}
