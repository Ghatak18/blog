import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../types';
import { authService } from '../services';
import { asyncHandler, ApiResponse } from '../utils';

export const login = asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await authService.login(req.body);
  res.status(200).json(ApiResponse.success(result, 'Login successful'));
});

export const register = asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await authService.register(req.body);
  res.status(201).json(ApiResponse.success(result, 'Registration successful'));
});

export const getProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await authService.getProfile(req.user!.id);
  res.status(200).json(ApiResponse.success(user));
});