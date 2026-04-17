"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderController = void 0;
const order_service_1 = require("../services/order.service");
class OrderController {
    orderService;
    constructor() {
        this.orderService = new order_service_1.OrderService();
    }
    createOrder = async (req, res) => {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const order = await this.orderService.createOrder(req.body, req.user);
            res.status(201).json(order);
        }
        catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    };
    getOrders = async (req, res) => {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const orders = await this.orderService.getOrders(req.user);
            res.json(orders);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    getOrderById = async (req, res) => {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const order = await this.orderService.getOrderById(req.params.id, req.user);
            res.json(order);
        }
        catch (error) {
            const status = error.message.includes('Unauthorized') ? 403 : 404;
            res.status(status).json({ success: false, message: error.message });
        }
    };
    updateOrderStatus = async (req, res) => {
        try {
            const { status } = req.body;
            const order = await this.orderService.updateOrderStatus(req.params.id, status);
            res.json(order);
        }
        catch (error) {
            res.status(404).json({ success: false, message: error.message });
        }
    };
}
exports.OrderController = OrderController;
