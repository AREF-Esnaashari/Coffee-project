import mongoose, { Model, Schema, Types } from 'mongoose';

interface TPRODUCT {
  name: string;
  image: string;
  price: number;
  isAvailable: boolean;

  category: Types.ObjectId;
  description: string;
  slug: string;
}
const modelSchema = new Schema<TPRODUCT>(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    isAvailable: { type: Boolean, required: true, default: true },
    slug: { type: String, unique: true, required: true, lowercase: true, trim: true },
    description: {
      type: String,
      default: '',
    },

    category: { type: Schema.Types.ObjectId, required: true, ref: 'Category' },
  },
  { timestamps: true }
);
const Product: Model<TPRODUCT> =
  mongoose.models.Product || mongoose.model<TPRODUCT>('Product', modelSchema);
export default Product;
