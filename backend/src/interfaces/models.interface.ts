import { Types } from 'mongoose';

export interface IUser {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName?: string;
  role: 'USER' | 'ADMIN';
  gender?: string;
  image?: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IReview {
  userId: number;
  username: string;
  rating: number;
  comment: string;
  date?: Date;
}

export interface IProduct {
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
  images?: string[];
  reviews?: IReview[];
}

export interface IOrderItem {
  productId: Types.ObjectId;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface IAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface IOrder {
  userId: Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: IAddress;
  paymentMethod: string;
  createdAt?: Date;
  updatedAt?: Date;
}
