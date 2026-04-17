"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_service_1 = require("../services/user.service");
class UserController {
    userService;
    constructor() {
        this.userService = new user_service_1.UserService();
    }
    getAllUsers = async (req, res) => {
        try {
            const users = await this.userService.getAllUsers();
            res.json(users);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    getUserById = async (req, res) => {
        try {
            const user = await this.userService.getUserById(req.params.id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.json(user);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    updateUser = async (req, res) => {
        try {
            const userId = req.params.id;
            // Allow user to update themselves or Admin to update anyone
            if (req.user?.role !== 'ADMIN' && req.user._id.toString() !== userId) {
                return res.status(403).json({ success: false, message: 'Unauthorized' });
            }
            const updatedUser = await this.userService.updateUser(userId, req.body);
            res.json(updatedUser);
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    deleteUser = async (req, res) => {
        try {
            const userId = req.params.id;
            const result = await this.userService.deleteUser(userId);
            res.json({ success: result });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
}
exports.UserController = UserController;
