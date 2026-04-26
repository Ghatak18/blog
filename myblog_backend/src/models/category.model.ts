import mongoose, { Schema } from 'mongoose';
import type { ICategoryDocument } from '../types';
import { slugify } from '../utils';

const categorySchema = new Schema<ICategoryDocument>(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      maxlength: [200, 'Description cannot exceed 200 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate slug before saving
categorySchema.pre<ICategoryDocument>('save', async function () {
  if (this.isModified('name')) {
    this.slug = slugify(this.name);
  }
  // Mongoose handles the completion automatically because it's async
});
const Category = mongoose.model<ICategoryDocument>('Category', categorySchema);

export default Category;