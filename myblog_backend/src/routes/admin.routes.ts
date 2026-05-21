import { Router } from 'express';
import multer from 'multer';
import {
  createPost,
  updatePost,
  deletePost,
  togglePostStatus,
  getAdminPosts,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadImage,
} from '../controllers';
import { authenticate, authorize, validate } from '../middleware';
import {
  createPostSchema,
  updatePostSchema,
  postQuerySchema,
  createCategorySchema,
  updateCategorySchema,
} from '../validators';

const router = Router();

// All admin routes require authentication
router.use(authenticate);

// Posts
router.get('/posts', validate(postQuerySchema, 'query'), getAdminPosts);
router.post('/posts', validate(createPostSchema), createPost);
router.put('/posts/:id', validate(updatePostSchema), updatePost);
router.delete('/posts/:id', deletePost);
router.patch('/posts/:id/status', togglePostStatus);

// Categories
router.post('/categories', validate(createCategorySchema), createCategory);
router.put('/categories/:id', validate(updateCategorySchema), updateCategory);
router.delete('/categories/:id', deleteCategory);

// Upload
const upload = multer({ dest: 'uploads/' });
router.post('/upload', upload.single('image'), uploadImage as any);

export default router;