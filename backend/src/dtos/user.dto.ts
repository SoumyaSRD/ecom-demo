/**
 * @swagger
 * components:
 *   schemas:
 *     UserDTO:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         username:
 *           type: string
 *         email:
 *           type: string
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         role:
 *           type: string
 *         gender:
 *           type: string
 *         image:
 *           type: string
 *     UpdateUserDTO:
 *       type: object
 *       properties:
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         email:
 *           type: string
 *         gender:
 *           type: string
 *         image:
 *           type: string
 */

export interface UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  email?: string;
  gender?: string;
  image?: string;
}
