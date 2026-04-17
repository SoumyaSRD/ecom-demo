/**
 * @swagger
 * components:
 *   schemas:
 *     OrderItemDTO:
 *       type: object
 *       properties:
 *         productId:
 *           type: string
 *         productName:
 *           type: string
 *         productImage:
 *           type: string
 *         quantity:
 *           type: number
 *         price:
 *           type: number
 *         totalPrice:
 *           type: number
 *     AddressDTO:
 *       type: object
 *       properties:
 *         street:
 *           type: string
 *         city:
 *           type: string
 *         state:
 *           type: string
 *         zipCode:
 *           type: string
 *         country:
 *           type: string
 *     OrderDTO:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         userId:
 *           type: string
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/OrderItemDTO'
 *         totalAmount:
 *           type: number
 *         status:
 *           type: string
 *           enum: [pending, processing, shipped, delivered, cancelled]
 *         shippingAddress:
 *           $ref: '#/components/schemas/AddressDTO'
 *         paymentMethod:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *     CreateOrderDTO:
 *       type: object
 *       required:
 *         - items
 *         - totalAmount
 *         - shippingAddress
 *         - paymentMethod
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/OrderItemDTO'
 *         totalAmount:
 *           type: number
 *         shippingAddress:
 *           $ref: '#/components/schemas/AddressDTO'
 *         paymentMethod:
 *           type: string
 */

export interface CreateOrderDTO {
  items: any[];
  totalAmount: number;
  shippingAddress: any;
  paymentMethod: string;
}
