"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const User_1 = __importDefault(require("../models/User"));
const base_repository_1 = require("./base.repository");
class UserRepository extends base_repository_1.BaseRepository {
    constructor() {
        super(User_1.default);
    }
    async findByUsername(username) {
        return await this.model.findOne({ username }).exec();
    }
    async findByEmail(email) {
        return await this.model.findOne({ email }).exec();
    }
}
exports.UserRepository = UserRepository;
