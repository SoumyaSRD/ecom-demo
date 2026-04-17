"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const product_repository_1 = require("../repositories/product.repository");
class ProductService {
    productRepository;
    constructor() {
        this.productRepository = new product_repository_1.ProductRepository();
    }
    async getAllProducts() {
        const products = await this.productRepository.findAll();
        return { products, total: products.length, skip: 0, limit: products.length };
    }
    async getProductById(id) {
        return await this.productRepository.findById(id);
    }
    async searchProducts(query) {
        const products = await this.productRepository.searchProducts(query);
        return { products, total: products.length };
    }
    async getCategories() {
        return await this.productRepository.getCategories();
    }
    async getProductsByCategory(category) {
        const products = await this.productRepository.findByCategory(category);
        return { products, total: products.length };
    }
    async addProduct(productData) {
        return await this.productRepository.create(productData);
    }
}
exports.ProductService = ProductService;
