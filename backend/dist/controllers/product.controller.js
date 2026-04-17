"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const product_service_1 = require("../services/product.service");
class ProductController {
    productService;
    constructor() {
        this.productService = new product_service_1.ProductService();
    }
    getProducts = async (req, res) => {
        try {
            const result = await this.productService.getAllProducts();
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    getProductById = async (req, res) => {
        try {
            const product = await this.productService.getProductById(req.params.id);
            if (!product) {
                return res.status(404).json({ success: false, message: 'Product not found' });
            }
            res.json(product);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    searchProducts = async (req, res) => {
        try {
            const { q } = req.query;
            const result = await this.productService.searchProducts(q);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    getCategories = async (req, res) => {
        try {
            const categories = await this.productService.getCategories();
            res.json(categories);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    getProductsByCategory = async (req, res) => {
        try {
            const result = await this.productService.getProductsByCategory(req.params.category);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    addProduct = async (req, res) => {
        try {
            const product = await this.productService.addProduct(req.body);
            res.status(201).json(product);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
}
exports.ProductController = ProductController;
