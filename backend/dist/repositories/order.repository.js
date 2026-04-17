"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRepository = void 0;
const Order_1 = __importDefault(require("../models/Order"));
const base_repository_1 = require("./base.repository");
class OrderRepository extends base_repository_1.BaseRepository {
    constructor() {
        super(Order_1.default);
    }
    async findByUserId(userId) {
        return await this.model.find({ userId }).sort({ createdAt: -1 }).exec();
    }
    async findAllOrders() {
        return await this.model.find({}).sort({ createdAt: -1 }).exec();
    }
}
exports.OrderRepository = OrderRepository;
