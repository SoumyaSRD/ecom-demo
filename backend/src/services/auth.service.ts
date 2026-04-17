import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';
import { IUserDocument } from '../models/User';

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async login(username: string, password: string): Promise<any> {
    const user = await this.userRepository.findByUsername(username);

    if (!user || !(await user.comparePassword(password))) {
      throw new Error('Invalid username or password');
    }

    const token = this.generateToken(user);

    return {
      id: user._id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      gender: user.gender,
      image: user.image,
      role: user.role,
      token: token
    };
  }

  async register(userData: any): Promise<any> {
    const { name, email, password, gender } = userData;
    const [firstName, ...lastNameParts] = (name || '').split(' ');
    const lastName = lastNameParts.join(' ') || '';

    const existingUser = await this.userRepository.findOne({ $or: [{ email }, { username: email.split('@')[0] }] });
    if (existingUser) {
      throw new Error('User already exists');
    }

    const user = await this.userRepository.create({
      username: email.split('@')[0],
      email,
      password,
      firstName: firstName || 'User',
      lastName: lastName || '',
      gender: gender || 'unknown',
      role: 'USER',
      image: 'https://dummyjson.com/icon/user/128'
    });

    const token = this.generateToken(user);

    return {
      id: user._id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      gender: user.gender,
      image: user.image,
      role: user.role,
      token: token
    };
  }

  private generateToken(user: IUserDocument): string {
    return jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'supersecretkey',
      { expiresIn: '24h' }
    );
  }
}
