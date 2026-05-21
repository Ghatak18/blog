import { Post, Category, Tag } from '../models';
import { ApiError } from '../utils';
import mongoose from 'mongoose';
// ✅ Correct
import type { IPostPreview, PaginatedResult } from '../types';
import type { CreatePostInput, UpdatePostInput, PostQueryInput } from '../validators';

export class PostService {
  // Public: Get published posts with filtering, search, pagination
  async findAll(query: PostQueryInput): Promise<PaginatedResult<IPostPreview>> {
    const { search, category, tag, sort, page = 1, limit = 10 } = query;

    const filter: any = {
      status: 'published',
      isDeleted: false,
    };

    // Resolve category slug to ID
    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (!cat) {
        return this.emptyResult(page, limit);
      }
      filter.category = cat._id;
    }

    // Resolve tag slugs to IDs
    if (tag) {
      const tagSlugs = tag.split(',').map((t) => t.trim());
      const tags = await Tag.find({ slug: { $in: tagSlugs } });
      if (tags.length === 0) {
        return this.emptyResult(page, limit);
      }
      filter.tags = { $in: tags.map((t) => t._id) };
    }

    // Text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Sort options
    let sortOption: any = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    else if (sort === 'popular') sortOption = { viewCount: -1 };
    else if (sort === 'readingTime') sortOption = { readingTime: 1 };
    else if (sort === 'readingTime-desc') sortOption = { readingTime: -1 };
    else if (sort === 'title-asc') sortOption = { title: 1 };

    // If searching, sort by relevance
    if (search) {
      sortOption = { score: { $meta: 'textScore' } };
    }

    // Execute query
    const [posts, total] = await Promise.all([
      Post.find(filter)
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('category', 'name slug')
        .populate('tags', 'name slug')
        .select('-content -__v')
        .lean(),
      Post.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      items: posts.map((p: any) => ({
        _id: p._id.toString(),
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        featuredImage: p.featuredImage,
        category: p.category,
        tags: p.tags,
        status: p.status,
        viewCount: p.viewCount,
        readingTime: p.readingTime,
        createdAt: p.createdAt,
      })),
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }

  // Public: Get single post by slug
  async findBySlug(slug: string) {
    const post = await Post.findOneAndUpdate(
      { slug, status: 'published', isDeleted: false },
      { $inc: { viewCount: 1 } }, // Increment view count
      { new: true }
    )
      .populate('category', 'name slug')
      .populate('tags', 'name slug')
      .populate('author', 'username displayName avatar');

    if (!post) {
      throw ApiError.notFound('Post not found');
    }

    return post;
  }

  // Admin: Get post by ID (including drafts)
  async findById(id: string) {
    const post = await Post.findOne({ _id: id, isDeleted: false })
      .populate('category', 'name slug')
      .populate('tags', 'name slug');

    if (!post) {
      throw ApiError.notFound('Post not found');
    }

    return post;
  }

  // Admin: Create post
async create(data: CreatePostInput, authorId: string) {
  const postData: any = {
    ...data,
    author: new mongoose.Types.ObjectId(authorId),
  };

  // Convert category string to ObjectId if present
  if (data.category) {
    postData.category = new mongoose.Types.ObjectId(data.category);
  }

  // Convert tag strings to ObjectIds if present
  if (data.tags && data.tags.length > 0) {
    postData.tags = data.tags.map((tagId) => new mongoose.Types.ObjectId(tagId));
  }

  const post = await Post.create(postData);
  return post;
}




  // Admin: Update post
  async update(id: string, data: UpdatePostInput) {
    const post = await Post.findOneAndUpdate(
      { _id: id, isDeleted: false },
      data,
      { new: true, runValidators: true }
    );

    if (!post) {
      throw ApiError.notFound('Post not found');
    }

    return post;
  }

  // Admin: Soft delete post
  async delete(id: string) {
    const post = await Post.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!post) {
      throw ApiError.notFound('Post not found');
    }

    return post;
  }

  // Admin: Toggle post status
  async toggleStatus(id: string) {
    const post = await Post.findOne({ _id: id, isDeleted: false });

    if (!post) {
      throw ApiError.notFound('Post not found');
    }

    post.status = post.status === 'draft' ? 'published' : 'draft';
    await post.save();

    return post;
  }

  // Admin: Get all posts (including drafts, for dashboard)
  async findAllAdmin(
    query: PostQueryInput
  ): Promise<PaginatedResult<any>> {
    const { page = 1, limit = 10, status, search } = query;

    const filter: any = { isDeleted: false };

    if (status) filter.status = status;
    if (search) filter.$text = { $search: search };

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('category', 'name slug')
        .populate('tags', 'name slug')
        .populate('author', 'username displayName')
        .select('-content -__v')
        .lean(),
      Post.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      items: posts,
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }

  private emptyResult(page: number, limit: number): PaginatedResult<IPostPreview> {
    return {
      items: [],
      total: 0,
      page,
      limit,
      totalPages: 0,
      hasNextPage: false,
      hasPrevPage: false,
    };
  }
}

export const postService = new PostService();