"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
