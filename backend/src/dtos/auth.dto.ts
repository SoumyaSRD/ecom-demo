/**
 * @swagger
 * components:
 *   schemas:
 *     LoginDTO:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *         password:
 *           type: string
 *     RegisterDTO:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         gender:
 *           type: string
 *     AuthResponseDTO:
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
 *         token:
 *           type: string
 *         image:
 *           type: string
 */

import { UpdateUserDTO } from "./user.dto";

export interface LoginDTO {
  username: string;
  password?: string;
}

export interface RegisterDTO extends UpdateUserDTO {
  name: string;
  gender?: string;
  password?: string;
}
