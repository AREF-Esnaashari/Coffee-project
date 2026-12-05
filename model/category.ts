import mongoose, { Model, Schema } from 'mongoose';

interface TCategory {
  name_category: string;
  icon_category?: string;
  slug: string;
}

const categorySchema = new Schema<TCategory>(
  {
    name_category: { type: String, required: true, trim: true, unique: true },
    icon_category: { type: String },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);
const Category: Model<TCategory> =
  mongoose.models.Category || mongoose.model<TCategory>('Category', categorySchema);

export default Category;
