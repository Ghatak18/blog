import type { Request, Response } from 'express';
import type { AuthRequest } from '../types';
import { postService } from '../services';
import { asyncHandler, ApiResponse } from '../utils';

// ============ PUBLIC ============

export const getPosts = asyncHandler(async (req: Request, res: Response) => {
  const query = req.validatedQuery || req.query;
  const result = await postService.findAll(query);
  res.status(200).json(
    ApiResponse.paginated(result.items, {
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
      hasNextPage: result.hasNextPage,
      hasPrevPage: result.hasPrevPage,
    })
  );
});

export const getPostBySlug = asyncHandler(async (req: Request, res: Response) => {
    const slug = req.params.slug as string;

    const post = await postService.findBySlug(slug);
  res.status(200).json(ApiResponse.success(post));
});

// ============ ADMIN ============

export const createPost = asyncHandler(async (req: AuthRequest, res: Response) => {

  const post = await postService.create(req.body, req.user!.id);
  res.status(201).json(ApiResponse.success(post, 'Post created'));
});

export const updatePost = asyncHandler(async (req: AuthRequest, res: Response) => {
    const id = req.params.slug as string;
  const post = await postService.update(id, req.body);
  res.status(200).json(ApiResponse.success(post, 'Post updated'));
});

export const deletePost = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.slug as string;  
  const post = await postService.delete(id);
  res.status(200).json(ApiResponse.success(post, 'Post deleted'));
});

export const togglePostStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
    const post = await postService.toggleStatus(id);
  res.status(200).json(ApiResponse.success(post, 'Post status toggled'));
});

export const getAdminPosts = asyncHandler(async (req: AuthRequest, res: Response) => {
  const query = req.validatedQuery || req.query;
  const result = await postService.findAllAdmin(query);
  res.status(200).json(
    ApiResponse.paginated(result.items, {
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
      hasNextPage: result.hasNextPage,
      hasPrevPage: result.hasPrevPage,
    })
  );
});