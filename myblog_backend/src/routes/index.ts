import { Router } from 'express';
import authRoutes from './auth.routes';
import postRoutes from './post.routes';
import adminRoutes from './admin.routes';
import categoryRoutes from './category.routes';
import tagRoutes from './tag.routes';
const router = Router();

router.use('/auth', authRoutes);
router.use('/posts', postRoutes);
router.use('/categories', categoryRoutes);
router.use('/tags', tagRoutes);
router.use('/admin', adminRoutes);

export default router;