import mongoose, { Schema, Model, Document } from 'mongoose';
import { IOrder, IOrderItem, IAddress } from '../interfaces/models.interface';

export interface IOrderDocument extends Document, Omit<IOrder, '_id'> {}

const orderItemSchema = new Schema<IOrderItem>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String, required: true },
  productImage: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true },
  totalPrice: { type: Number, required: true }
});

const addressSchema = new Schema<IAddress>({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: String, required: true }
});

const orderSchema = new Schema<IOrderDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  totalAmount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], 
    default: 'pending' 
  },
  shippingAddress: addressSchema,
  paymentMethod: { type: String, required: true }
}, { timestamps: true });

const Order: Model<IOrderDocument> = mongoose.model<IOrderDocument>('Order', orderSchema);
export default Order;
