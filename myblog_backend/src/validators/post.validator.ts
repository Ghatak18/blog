import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createPostSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters'),
  content: z
    .string()
    .min(1, 'Content is required'),
  excerpt: z
    .string()
    .max(500, 'Excerpt cannot exceed 500 characters')
    .optional(),
  category: z
    .string()
    .regex(objectIdRegex, 'Invalid category ID')
    .optional(),
  tags: z
    .array(z.string().regex(objectIdRegex, 'Invalid tag ID'))
    .max(10, 'Cannot have more than 10 tags')
    .optional()
    .default([]),
  status: z
  .enum(['draft', 'published'])
  .optional()
  .default('draft'),
  seoTitle: z
    .string()
    .max(70, 'SEO title cannot exceed 70 characters')
    .optional(),
  seoDescription: z
    .string()
    .max(160, 'SEO description cannot exceed 160 characters')
    .optional(),
});

export const updatePostSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .optional(),
  content: z
    .string()
    .min(1, 'Content is required')
    .optional(),
  excerpt: z
    .string()
    .max(500, 'Excerpt cannot exceed 500 characters')
    .optional(),
  category: z
    .string()
    .regex(objectIdRegex, 'Invalid category ID')
    .optional(),
  tags: z
    .array(z.string().regex(objectIdRegex, 'Invalid tag ID'))
    .max(10, 'Cannot have more than 10 tags')
    .optional(),
  status: z
    .enum(['draft', 'published'])
    .optional()
    .default('draft'),
  seoTitle: z
    .string()
    .max(70, 'SEO title cannot exceed 70 characters')
    .optional(),
  seoDescription: z
    .string()
    .max(160, 'SEO description cannot exceed 160 characters')
    .optional(),
});

export const postQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
  sort: z
    .enum(['newest', 'oldest', 'popular', 'readingTime', 'readingTime-desc', 'title-asc'])
    .optional()
    .default('newest'),
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .pipe(z.number().min(1)),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .pipe(z.number().min(1).max(50)),
  status: z
    .enum(['draft', 'published'])
    .optional(),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type PostQueryInput = z.infer<typeof postQuerySchema>;