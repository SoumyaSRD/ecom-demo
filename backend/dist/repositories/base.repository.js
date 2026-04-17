"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
class BaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(item) {
        const newItem = new this.model(item);
        return await newItem.save();
    }
    async findAll(filter = {}) {
        return await this.model.find(filter).exec();
    }
    async findById(id) {
        return await this.model.findById(id).exec();
    }
    async findOne(filter) {
        return await this.model.findOne(filter).exec();
    }
    async update(id, item) {
        return await this.model.findByIdAndUpdate(id, item, { new: true }).exec();
    }
    async delete(id) {
        const result = await this.model.findByIdAndDelete(id).exec();
        return !!result;
    }
}
exports.BaseRepository = BaseRepository;
