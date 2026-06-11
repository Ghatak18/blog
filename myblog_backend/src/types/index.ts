// import {Request} from 'express'
// import {Document,Types} from 'mongoose'//
//import mongoose;
// import type nodeCrypto = require('node:crypto');
import type { Request } from 'express';
import type { Document, Types, Model } from 'mongoose';
//import type { File } from 'multer';


export interface IUser{
    username: string;
    email: string;
    password: string;
    displayName: string;
    bio?: string
    avatar?: string
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUserDocument extends IUser,Document{
    _id: Types.ObjectId;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IUserPayload{
    id: string;
    email:string;
    role:UserRole;
}

export type UserRole = "admin"|"author";

export interface IPost{
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    featuredImage?:{
        url:string;
        publicId: string;
    };
    category: Types.ObjectId | ICategory;
    tags: Types.ObjectId[] | ITag[]
    status: PostStatus;
    viewCount: number;
    readingTime: number;
    isDeleted: boolean;
    seoTitle?: string;
    seoDescription?: string;
    author: Types.ObjectId | IUser;
    createdAt: Date;
    updatedAt: Date;
}

export interface IPostDocument extends IPost, Document{
    _id: Types.ObjectId;
    generatedSlug() : string;
    calculateReadingTime(): number 
}

export type PostStatus = "draft" | "published";

export interface IPostPreview{
    _id: string;
    title: string;
    slug: string;
    excerpt?: string;
    featuredImage?:{
        url: string;
    }
    category:{
        _id: string;
        name:string;
        slug:string;
    };
    tags:{
        _id: string;
        name: string;
        slug: string;
    }[];
    status: PostStatus;
    viewCount: number;
    readingTime: number;
    createdAt: string;
}

export interface ICategory{
    name: string;
    slug: string;
    description?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface ICategoryDocument extends ICategory, Document{
    _id: Types.ObjectId;
}

export interface ITag{
    name: string;
    slug:string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ITagDocument extends ITag, Document{
    _id: Types.ObjectId;
}

export interface paginationMeta{
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface ApiResponse<T= any>{
    success: boolean;
    data?: T;
    message?: string;
    meta?: paginationMeta;
    error?:{
        code: string;
        message: string;
        details?: any;
    };

}

export interface PostQueryParams{
    search?: string;
    category?: string;
    tag?: string;
    sort?: SortOption;
    page?: number;
    limit?: number;
    status?: PostStatus;
}

export type SortOption = 
    | 'newest'
    | 'oldest'
    | 'popular'
    | 'readingTime'
    | 'readingztime-desc'
    | 'title-asc'

export interface LoginRequest{
    email: string;
    password: string;
}

export interface RegisterRequest{
    username: string;
    email: string;
    password: string;
    displayName: string;
}

export interface AuthResponse{
    token: string;
    user:{
        id:string;
        username: string;
        email:string;
        displayName: string;
        avatar?: string;
        role: UserRole;
    };

}

export interface AuthRequest extends Request{
    user?: IUserPayload
}

export interface CloudinaryUploadResult{
    url: string;
    publicId: string;
}

export interface ApiErrorDetail{
    field?: string;
    message: string;
}

export interface ApiErrorDetail{
    field?: string;
    message: string;
}

export interface PaginatedResult<T>{
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface CreatePostDTO {
  title: string;
  content: string;
  excerpt?: string;
  featuredImage?: CloudinaryUploadResult;
  category: string;  // category ID
  tags?: string[];    // tag IDs
  status: PostStatus;
  seoTitle?: string;
  seoDescription?: string;
}

export interface UpdatePostDTO {
  title?: string;
  content?: string;
  excerpt?: string;
  featuredImage?: CloudinaryUploadResult;
  category?: string;
  tags?: string[];
  status?: PostStatus;
  seoTitle?: string;
  seoDescription?: string;
}

export interface CreateCategoryDTO {
  name: string;
  description?: string;
}

export interface CreateTagDTO {
  name: string;
}

export interface EnvConfig {
  PORT: number;
  MONGODB_URI: string;
  CLOUDINARY_CLOUD_NAME: string;
  CLOUDINARY_API_KEY: string;
  CLOUDINARY_API_SECRET: string;
  JWT_SECRET: string;
  JWT_EXPIRE: string;
  NODE_ENV: 'development' | 'production';
}

// ============================================
// Mongoose Model Static Methods Types
// ============================================

export interface IPostModel extends Model<IPostDocument> {
  findBySlug(slug: string): Promise<IPostDocument | null>;
}

export interface IUserModel extends Model<IUserDocument> {
  findByEmail(email: string): Promise<IUserDocument | null>;
}
// export interface UploadedFile {
//   fieldname: string;
//   originalname: string;
//   encoding: string;
//   mimetype: string;
//   destination: string;
//   filename: string;
//   path: string;
//   size: number;
// }

// export interface AuthRequestWithFile extends AuthRequest {
//   file?: UploadedFile;
// }