"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
class AuthController {
    authService;
    constructor() {
        this.authService = new auth_service_1.AuthService();
    }
    login = async (req, res) => {
        try {
            const { username, password } = req.body;
            const result = await this.authService.login(username, password);
            res.json(result);
        }
        catch (error) {
            res.status(401).json({ success: false, message: error.message });
        }
    };
    register = async (req, res) => {
        try {
            const result = await this.authService.register(req.body);
            res.status(201).json(result);
        }
        catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    };
    refresh = async (req, res) => {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            // Using any here to access Mongoose properties since req.user is base IUser
            const user = req.user;
            res.json({ ...user.toObject(), token: req.token });
        }
        catch (error) {
            res.status(401).json({ success: false, message: error.message });
        }
    };
}
exports.AuthController = AuthController;
