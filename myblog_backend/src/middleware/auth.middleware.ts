import type { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { AuthRequest, IUserPayload } from '../types';
import { ApiError } from '../utils';
import { User } from '../models';
import { config } from '../config';

export async function authenticate(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    let token: string | undefined;

    // Extract token from Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(ApiError.unauthorized('Not authenticated. Please login.'));
    }

    // Verify token
    const decoded = jwt.verify(token, config.JWT_SECRET) as IUserPayload;

    // Check if user still exists
    const user = await User.findById(decoded.id).select('id email role');
    if (!user) {
      return next(ApiError.unauthorized('User no longer exists.'));
    }

    // Attach user to request
    req.user = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(ApiError.unauthorized('Invalid token.'));
    }
    if (error instanceof jwt.TokenExpiredError) {
      return next(ApiError.unauthorized('Token expired. Please login again.'));
    }
    next(error);
  }
}

// Optional auth — attaches user if token present, but doesn't block
export async function optionalAuth(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    let token: string | undefined;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) return next();

    const decoded = jwt.verify(token, config.JWT_SECRET) as IUserPayload;
    const user = await User.findById(decoded.id).select('id email role');
    
    if (user) {
      req.user = {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      };
    }

    next();
  } catch {
    // If token invalid, just don't attach user — no error
    next();
  }
}

// Role-based authorization
export function authorize(...roles: string[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Not authenticated.'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        ApiError.forbidden('You do not have permission to perform this action.')
      );
    }

    next();
  };
}