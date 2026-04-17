"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_repository_1 = require("../repositories/user.repository");
class AuthService {
    userRepository;
    constructor() {
        this.userRepository = new user_repository_1.UserRepository();
    }
    async login(username, password) {
        const user = await this.userRepository.findByUsername(username);
        if (!user || !(await user.comparePassword(password))) {
            throw new Error('Invalid username or password');
        }
        const token = this.generateToken(user);
        return {
            id: user._id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            gender: user.gender,
            image: user.image,
            role: user.role,
            token: token
        };
    }
    async register(userData) {
        const { name, email, password, gender } = userData;
        const [firstName, ...lastNameParts] = (name || '').split(' ');
        const lastName = lastNameParts.join(' ') || '';
        const existingUser = await this.userRepository.findOne({ $or: [{ email }, { username: email.split('@')[0] }] });
        if (existingUser) {
            throw new Error('User already exists');
        }
        const user = await this.userRepository.create({
            username: email.split('@')[0],
            email,
            password,
            firstName: firstName || 'User',
            lastName: lastName || '',
            gender: gender || 'unknown',
            role: 'USER',
            image: 'https://dummyjson.com/icon/user/128'
        });
        const token = this.generateToken(user);
        return {
            id: user._id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            gender: user.gender,
            image: user.image,
            role: user.role,
            token: token
        };
    }
    generateToken(user) {
        return jsonwebtoken_1.default.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '24h' });
    }
}
exports.AuthService = AuthService;
