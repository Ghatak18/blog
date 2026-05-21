import { Category, Post } from '../models';
import { ApiError } from '../utils';
import type { CreateCategoryInput, UpdateCategoryInput } from '../validators';

export class CategoryService {
  async findAll() {
    const categories = await Category.find().sort({ name: 1 }).lean();

    // Get post count for each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Post.countDocuments({
          category: cat._id,
          status: 'published',
          isDeleted: false,
        });
        return {
          ...cat,
          postCount: count,
        };
      })
    );

    return categoriesWithCount;
  }

  async findById(id: string) {
    const category = await Category.findById(id);
    if (!category) {
      throw ApiError.notFound('Category not found');
    }
    return category;
  }

  async create(data: CreateCategoryInput) {
    const existing = await Category.findOne({
      name: { $regex: new RegExp(`^${data.name}$`, 'i') },
    });

    if (existing) {
      throw ApiError.conflict('Category with this name already exists');
    }

    const category = await Category.create(data);
    return category;
  }

  async update(id: string, data: UpdateCategoryInput) {
    const category = await Category.findById(id);
    if (!category) {
      throw ApiError.notFound('Category not found');
    }

    if (data.name) {
      const existing = await Category.findOne({
        name: { $regex: new RegExp(`^${data.name}$`, 'i') },
        _id: { $ne: id },
      });

      if (existing) {
        throw ApiError.conflict('Category with this name already exists');
      }
    }

    Object.assign(category, data);
    await category.save();

    return category;
  }

  async delete(id: string) {
    const category = await Category.findById(id);
    if (!category) {
      throw ApiError.notFound('Category not found');
    }

    // Check if any posts are using this category
    const postCount = await Post.countDocuments({ category: id, isDeleted: false });
    if (postCount > 0) {
      throw ApiError.conflict(
        `Cannot delete category. ${postCount} post(s) are using it.`
      );
    }

    await category.deleteOne();
    return { message: 'Category deleted successfully' };
  }
}

export const categoryService = new CategoryService();