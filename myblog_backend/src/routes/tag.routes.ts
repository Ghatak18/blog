import { Router } from 'express';
import Tag from '../models/tag.model';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const tags = await Tag.find().sort({ name: 1 });
    res.json({ success: true, data: tags });
  } catch (err) {
    next(err);
  }
});

export default router;