import jwt from 'jsonwebtoken';
import { User } from '../models';
import { ApiError } from '../utils';
import { config } from '../config';
import type { AuthResponse } from '../types';
import type { LoginInput, RegisterInput } from '../validators';


export class AuthService {
  async login(data: LoginInput): Promise<AuthResponse> {
    const { email, password } = data;

    // Find user and explicitly include password field
    
    console.log('Login attempt for:', email);

  // Try without select first
  const user = await User.findOne({ email }).select('+password');
  console.log('User found (without select):', !!user);
  
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }
    console.log('User found:', user.email, 'Password hash exists:', !!user.password);


    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Generate token
    const token = this.generateToken(user._id.toString(), user.email, user.role);

    return {
      token,
      user: {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        avatar: user.avatar,
        role: user.role,
      },
    };
  }

  async register(data: RegisterInput): Promise<AuthResponse> {
    const { username, email, password, displayName } = data;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      if (existingUser.email === email) {
        throw ApiError.conflict('Email already registered');
      }
      throw ApiError.conflict('Username already taken');
    }

    // Create user
    const user = await User.create({
      username,
      email,
      password,
      displayName,
      role: 'author', // First user is admin, you can change this later
    });

    // Generate token
    const token = this.generateToken(user._id.toString(), user.email, user.role);

    return {
      token,
      user: {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        avatar: user.avatar,
        role: user.role,
      },
    };
  }

  async getProfile(userId: string) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }
    return user;
  }

  private generateToken(id: string, email: string, role: string): string {
    return jwt.sign({ id, email, role }, config.JWT_SECRET, {
      expiresIn: '7d',
    });
  }
}

export const authService = new AuthService();