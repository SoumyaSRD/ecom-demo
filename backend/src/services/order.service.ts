import { OrderRepository } from '../repositories/order.repository';
import { IOrderDocument } from '../models/Order';
import { IUser } from '../interfaces/models.interface';

export class OrderService {
  private orderRepository: OrderRepository;

  constructor() {
    this.orderRepository = new OrderRepository();
  }

  async createOrder(orderData: any, user: IUser): Promise<IOrderDocument> {
    const { items, totalAmount, shippingAddress, paymentMethod } = orderData;
    const userData = user as any;
    
    return await this.orderRepository.create({
      userId: userData._id,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      status: 'pending'
    });
  }

  async getOrders(user: IUser): Promise<IOrderDocument[]> {
    const userData = user as any;
    if (user.role === 'ADMIN') {
      return await this.orderRepository.findAllOrders();
    }
    return await this.orderRepository.findByUserId(userData._id);
  }

  async getOrderById(id: string, user: IUser): Promise<IOrderDocument> {
    const order = await this.orderRepository.findById(id);
    const userData = user as any;
    
    if (!order) {
      throw new Error('Order not found');
    }

    if (user.role !== 'ADMIN' && order.userId.toString() !== userData._id?.toString()) {
      throw new Error('Unauthorized access to order');
    }

    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<IOrderDocument> {
    const order = await this.orderRepository.update(id, { status });
    
    if (!order) {
      throw new Error('Order not found');
    }

    return order;
  }
}
