import type { Request,Response } from 'express';
import type { AuthRequest } from '../types';
import { cloudinaryService } from '../services';
import { asyncHandler, ApiResponse, ApiError } from '../utils';

export const uploadImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw ApiError.badRequest('No file uploaded');
  }

  const result = await cloudinaryService.uploadImage(req.file.path, 'blog');

  res.status(200).json(ApiResponse.success(result, 'Image uploaded'));
});