import { Router } from 'express';
import { getPosts, getPostBySlug } from '../controllers';
import { validate } from '../middleware';
import { postQuerySchema } from '../validators';

const router = Router();

router.get('/', validate(postQuerySchema, 'query'), getPosts);
router.get('/:slug', getPostBySlug);

export default router;