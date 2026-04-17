import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { AuthRequest } from '../middleware/auth.middleware';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  getAllUsers = async (req: AuthRequest, res: Response) => {
    try {
      const users = await this.userService.getAllUsers();
      res.json(users);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getUserById = async (req: AuthRequest, res: Response) => {
    try {
      const user = await this.userService.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  updateUser = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.params.id;
      // Allow user to update themselves or Admin to update anyone
      if (req.user?.role !== 'ADMIN' && (req.user as any)._id.toString() !== userId) {
        return res.status(403).json({ success: false, message: 'Unauthorized' });
      }
      
      const updatedUser = await this.userService.updateUser(userId, req.body);
      res.json(updatedUser);
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  deleteUser = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.params.id;
      const result = await this.userService.deleteUser(userId);
      res.json({ success: result });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
}
