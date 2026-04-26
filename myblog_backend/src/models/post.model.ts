import mongoose, { Schema } from 'mongoose';
import type { IPostDocument, IPostModel, PostStatus } from '../types';
import { slugify, calculateReadingTime } from '../utils';

const postSchema = new Schema<IPostDocument, IPostModel>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      index: true,
    },
    content: {
      type: String, // Markdown content
      required: [true, 'Content is required'],
    },
    excerpt: {
      type: String,
      maxlength: [500, 'Excerpt cannot exceed 500 characters'],
    },
    featuredImage: {
      url: { type: String },
      publicId: { type: String },
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      index: true,
    },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Tag',
        index: true,
      },
    ],
    status: {
      type: String,
      enum: {
        values: ['draft', 'published'] as PostStatus[],
        message: 'Status must be draft or published',
      },
      default: 'draft',
      index: true,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    readingTime: {
      type: Number,
      default: 1,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
    seoTitle: {
      type: String,
      maxlength: [70, 'SEO title cannot exceed 70 characters'],
    },
    seoDescription: {
      type: String,
      maxlength: [160, 'SEO description cannot exceed 160 characters'],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret:any) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// ============================================
// Text index for full-text search
// ============================================
postSchema.index({ title: 'text', content: 'text' });

// ============================================
// Compound indexes for common queries
// ============================================
postSchema.index({ status: 1, isDeleted: 1, createdAt: -1 });
postSchema.index({ category: 1, status: 1, isDeleted: 1 });
postSchema.index({ tags: 1, status: 1, isDeleted: 1 });

// ============================================
// Pre-save hook: Generate slug & reading time
// ============================================
// 
// Add <IPostDocument> here to fix the "this" and "next" type error
postSchema.pre<IPostDocument>('save', async function () {
  // 1. Generate Slug (Keeping your original logic)
  if (this.isModified('title')) {
    this.slug = slugify(this.title);
  }

  // 2. Generate Reading Time & Excerpt
  if (this.isModified('content')) {
    this.readingTime = calculateReadingTime(this.content);
    
    if (!this.excerpt || this.isModified('content')) {
      const plainText = this.content
        .replace(/^#{1,6}\s/gm, '')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/`{1,3}.*?`{1,3}/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
        .replace(/>\s/g, '')
        .replace(/[-*+]\s/g, '')
        .replace(/\n/g, ' ')
        .trim();

      this.excerpt = plainText.substring(0, 300) + (plainText.length > 300 ? '...' : '');
    }
  }

  // No next() needed because the function is async!
});

// ============================================
// Static method: Find by slug
// ============================================
postSchema.statics.findBySlug = function (slug: string) {
  return this.findOne({ slug, isDeleted: false });
};

const Post = mongoose.model<IPostDocument, IPostModel>('Post', postSchema);

export default Post;