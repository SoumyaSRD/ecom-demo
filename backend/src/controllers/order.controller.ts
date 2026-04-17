import { Response } from 'express';
import { OrderService } from '../services/order.service';
import { AuthRequest } from '../middleware/auth.middleware';

export class OrderController {
  private orderService: OrderService;

  constructor() {
    this.orderService = new OrderService();
  }

  createOrder = async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) throw new Error('Unauthorized');
      const order = await this.orderService.createOrder(req.body, req.user);
      res.status(201).json(order);
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  getOrders = async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) throw new Error('Unauthorized');
      const orders = await this.orderService.getOrders(req.user);
      res.json(orders);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getOrderById = async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) throw new Error('Unauthorized');
      const order = await this.orderService.getOrderById(req.params.id, req.user);
      res.json(order);
    } catch (error: any) {
      const status = error.message.includes('Unauthorized') ? 403 : 404;
      res.status(status).json({ success: false, message: error.message });
    }
  };

  updateOrderStatus = async (req: AuthRequest, res: Response) => {
    try {
      const { status } = req.body;
      const order = await this.orderService.updateOrderStatus(req.params.id, status);
      res.json(order);
    } catch (error: any) {
      res.status(404).json({ success: false, message: error.message });
    }
  };
}
