import mongoose, { Schema } from 'mongoose';
import type { ITagDocument } from '../types';
import { slugify } from '../utils';

const tagSchema = new Schema<ITagDocument>(
  {
    name: {
      type: String,
      required: [true, 'Tag name is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [30, 'Name cannot exceed 30 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate slug before saving
tagSchema.pre<ITagDocument>('save',async function () {
  if (this.isModified('name')) {
    this.slug = slugify(this.name);
  }
});


const Tag = mongoose.model<ITagDocument>('Tag', tagSchema);

export default Tag;