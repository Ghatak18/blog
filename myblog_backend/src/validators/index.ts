export { loginSchema, registerSchema } from './auth.validator';
export type { LoginInput, RegisterInput } from './auth.validator';

export { createPostSchema, updatePostSchema, postQuerySchema } from './post.validator';
export type { CreatePostInput, UpdatePostInput, PostQueryInput } from './post.validator';

export { createCategorySchema, updateCategorySchema } from './category.validator';
export type { CreateCategoryInput, UpdateCategoryInput } from './category.validator';

export { createTagSchema, updateTagSchema } from './tag.validator';
export type { CreateTagInput, UpdateTagInput } from './tag.validator';