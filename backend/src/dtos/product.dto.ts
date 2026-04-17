/**
 * @swagger
 * components:
 *   schemas:
 *     ProductDTO:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         price:
 *           type: number
 *         description:
 *           type: string
 *         thumbnail:
 *           type: string
 *         category:
 *           type: string
 *         rating:
 *           type: number
 *         stock:
 *           type: number
 *         images:
 *           type: array
 *           items:
 *             type: string
 *     CreateProductDTO:
 *       type: object
 *       required:
 *         - title
 *         - price
 *         - description
 *         - thumbnail
 *         - category
 *       properties:
 *         title:
 *           type: string
 *         price:
 *           type: number
 *         description:
 *           type: string
 *         thumbnail:
 *           type: string
 *         category:
 *           type: string
 *         stock:
 *           type: number
 */

export interface CreateProductDTO {
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
  stock?: number;
}
