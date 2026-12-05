import mongoose, { Model, Schema, Types } from 'mongoose';

interface TCOMENTREVIEW {
  userId: string;
  content: string;
  userName: string;
  createdAt: Date;
  updatedAt: Date;
}
const modelschma = new Schema<TCOMENTREVIEW>(
  {
    userId: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    content: { type: String, required: true },
  },
  { timestamps: true }
);
const Comment: Model<TCOMENTREVIEW> =
  mongoose.models.Comment || mongoose.model<TCOMENTREVIEW>('Comment', modelschma);
export default Comment;
