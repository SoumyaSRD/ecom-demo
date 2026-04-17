import { UserRepository } from '../repositories/user.repository';
import { IUserDocument } from '../models/User';
import { UpdateUserDTO } from '../dtos/user.dto';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async getAllUsers(): Promise<IUserDocument[]> {
    return await this.userRepository.findAll();
  }

  async getUserById(id: string): Promise<IUserDocument | null> {
    return await this.userRepository.findById(id);
  }

  async updateUser(id: string, updateData: UpdateUserDTO): Promise<IUserDocument | null> {
    return await this.userRepository.update(id, updateData);
  }

  async deleteUser(id: string): Promise<boolean> {
    return await this.userRepository.delete(id);
  }
}
