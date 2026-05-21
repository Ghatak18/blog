import type { Request, Response } from 'express';
import { categoryService } from '../services';
import { asyncHandler, ApiResponse } from '../utils';

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await categoryService.findAll();
  res.status(200).json(ApiResponse.success(categories));
});

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await categoryService.create(req.body);
  res.status(201).json(ApiResponse.success(category, 'Category created'));
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id as string;
  const category = await categoryService.update(id, req.body);
  res.status(200).json(ApiResponse.success(category, 'Category updated'));
});

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
    const id = req.params.is as string;
  const result = await categoryService.delete(id);
  res.status(200).json(ApiResponse.success(result));
});