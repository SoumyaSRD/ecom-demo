"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const Product_1 = __importDefault(require("../models/Product"));
const base_repository_1 = require("./base.repository");
class ProductRepository extends base_repository_1.BaseRepository {
    constructor() {
        super(Product_1.default);
    }
    async searchProducts(query) {
        return await this.model.find({ $text: { $search: query } }).exec();
    }
    async getCategories() {
        return await this.model.distinct('category').exec();
    }
    async findByCategory(category) {
        return await this.model.find({ category }).exec();
    }
}
exports.ProductRepository = ProductRepository;
