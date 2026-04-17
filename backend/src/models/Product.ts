import mongoose, { Schema, Model, Document } from 'mongoose';
import { IProduct, IReview } from '../interfaces/models.interface';

export interface IProductDocument extends Document, Omit<IProduct, '_id'> {}

const reviewSchema = new Schema<IReview>({
  userId: { type: Number, required: true },
  username: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const productSchema = new Schema<IProductDocument>({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  thumbnail: { type: String, required: true },
  category: { type: String, required: true },
  rating: { type: Number, default: 0 },
  stock: { type: Number, required: true, default: 0 },
  images: [{ type: String }],
  reviews: [reviewSchema]
}, { timestamps: true });

productSchema.index({ title: 'text', description: 'text' });

const Product: Model<IProductDocument> = mongoose.model<IProductDocument>('Product', productSchema);
export default Product;
