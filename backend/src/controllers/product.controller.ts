import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';

export class ProductController {
  private productService: ProductService;

  constructor() {
    this.productService = new ProductService();
  }

  getProducts = async (req: Request, res: Response) => {
    try {
      const result = await this.productService.getAllProducts();
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getProductById = async (req: Request, res: Response) => {
    try {
      const product = await this.productService.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  searchProducts = async (req: Request, res: Response) => {
    try {
      const { q } = req.query;
      const result = await this.productService.searchProducts(q as string);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getCategories = async (req: Request, res: Response) => {
    try {
      const categories = await this.productService.getCategories();
      res.json(categories);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getProductsByCategory = async (req: Request, res: Response) => {
    try {
      const result = await this.productService.getProductsByCategory(req.params.category);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  addProduct = async (req: Request, res: Response) => {
    try {
      const product = await this.productService.addProduct(req.body);
      res.status(201).json(product);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
}
