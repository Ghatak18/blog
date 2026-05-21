// export { authService } from './auth.service';
// export { postService } from './post.service';
// export { categoryService } from './category.service';
// export { cloudinaryService } from './cloudinary.service';

import { AuthService } from './auth.service';
import { PostService } from './post.service';
import { CategoryService } from './category.service';
import { CloudinaryService } from './cloudinary.service';

export const authService = new AuthService();
export const postService = new PostService();
export const categoryService = new CategoryService();
export const cloudinaryService = new CloudinaryService();