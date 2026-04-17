"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_repository_1 = require("../repositories/user.repository");
class UserService {
    userRepository;
    constructor() {
        this.userRepository = new user_repository_1.UserRepository();
    }
    async getAllUsers() {
        return await this.userRepository.findAll();
    }
    async getUserById(id) {
        return await this.userRepository.findById(id);
    }
    async updateUser(id, updateData) {
        return await this.userRepository.update(id, updateData);
    }
    async deleteUser(id) {
        return await this.userRepository.delete(id);
    }
}
exports.UserService = UserService;
