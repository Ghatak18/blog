import {z} from 'zod';
import dotenv from 'dotenv';
import type {EnvConfig} from '../types';

dotenv.config();

const envSchema = z.object({
    PORT: z
        .string()
        .default('3000')
        .transform((val)=>parseInt(val,10))
        .pipe(z.number().min(1).max(65535)),
    MONGODB_URI: z
        .string()
        .min(1, 'MongoDB URI is required')
        .url('MongoDB URI must be a valid URL'),
  
    CLOUDINARY_CLOUD_NAME: z
        .string()
        .min(1, 'Cloudinary cloud name is required'),
  
    CLOUDINARY_API_KEY: z
        .string()
        .min(1, 'Cloudinary API key is required'),
  
    CLOUDINARY_API_SECRET: z
        .string()
        .min(1, 'Cloudinary API secret is required'),
  
    JWT_SECRET: z
        .string()
        .min(5, 'JWT secret must be at least 32 characters'),
  
    JWT_EXPIRE: z
        .string()
        .default('7d'),

    NODE_ENV: z
        .enum(['development','production'])
        .default('development')
    
});

let env: EnvConfig;

try{
    env = envSchema.parse(process.env);
} catch(error){
    if(error instanceof z.ZodError){
        const missingVars = error.issues
            .map((e) => ` - ${e.path.join('.')}: ${e.message}`)
            .join('\n');

        console.error(`❌ Invalid environment variables:\n${missingVars}`);
        process.exit(1);

    }
    throw error;
}

export const config: EnvConfig = env!;

export const isDev = config.NODE_ENV === 'development';
export const isProd = config.NODE_ENV === 'production';
