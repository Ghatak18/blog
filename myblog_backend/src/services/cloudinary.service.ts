import { cloudinary } from '../config';
import type { CloudinaryUploadResult } from '../types';

export class CloudinaryService {
  async uploadImage(filePath: string, folder: string = 'blog'): Promise<CloudinaryUploadResult> {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder,
        resource_type: 'image',
        quality: 'auto',
        fetch_format: 'auto',
      });

      return {
        url: result.secure_url,
        publicId: result.public_id,
      };
    } catch (error) {
      throw new Error('Failed to upload image to Cloudinary');
    }
  }

  async deleteImage(publicId: string): Promise<void> {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (error) {
      throw new Error('Failed to delete image from Cloudinary');
    }
  }
}

export const cloudinaryService = new CloudinaryService();