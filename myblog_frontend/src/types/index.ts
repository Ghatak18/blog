export interface User {
    id: string;
    username: string;
    email: string;
    displayname: string;
    avatar?: string;
    role: 'admin' | 'author';
}

// export interface PostPreview{
// _id: string;
// title: string;
// slug: string;
// except?: string;
// featuredImage?: {url: string};
// category: {_id: string; name: string; slug: string};
// tags: {_id: string; name: string; slug: string}[];
// status: 'draft' | 'published';
// viewCount: number;
// readingTime: number;
// createdAt: string;
// }

export interface PostPreview {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  featuredImage?: { url: string };
  category: { _id: string; name: string; slug: string } | null;
  tags: { _id: string; name: string; slug: string }[];
  status: 'draft' | 'published';
  viewCount: number;
  readingTime: number;
  createdAt: string;
}

export interface Post extends PostPreview{
    content: string;
    seoTitle: string;
    seoDescription?: string;
    author: {_id: string; username: string; displayName: string; avatar?: string};
}


export interface category{
    _id: string;
    name: string;
    slug: string;
    description?: string;
    postCount?: number;
    createdAt?: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: PaginationMeta;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}