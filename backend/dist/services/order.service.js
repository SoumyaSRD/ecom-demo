"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const order_repository_1 = require("../repositories/order.repository");
class OrderService {
    orderRepository;
    constructor() {
        this.orderRepository = new order_repository_1.OrderRepository();
    }
    async createOrder(orderData, user) {
        const { items, totalAmount, shippingAddress, paymentMethod } = orderData;
        const userData = user;
        return await this.orderRepository.create({
            userId: userData._id,
            items,
            totalAmount,
            shippingAddress,
            paymentMethod,
            status: 'pending'
        });
    }
    async getOrders(user) {
        const userData = user;
        if (user.role === 'ADMIN') {
            return await this.orderRepository.findAllOrders();
        }
        return await this.orderRepository.findByUserId(userData._id);
    }
    async getOrderById(id, user) {
        const order = await this.orderRepository.findById(id);
        const userData = user;
        if (!order) {
            throw new Error('Order not found');
        }
        if (user.role !== 'ADMIN' && order.userId.toString() !== userData._id?.toString()) {
            throw new Error('Unauthorized access to order');
        }
        return order;
    }
    async updateOrderStatus(id, status) {
        const order = await this.orderRepository.update(id, { status });
        if (!order) {
            throw new Error('Order not found');
        }
        return order;
    }
}
exports.OrderService = OrderService;
