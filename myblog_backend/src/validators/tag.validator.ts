import { z } from 'zod';

export const createTagSchema = z.object({
  name: z
    .string()
    .min(2, 'Tag name must be at least 2 characters')
    .max(30, 'Tag name cannot exceed 30 characters')
    .trim(),
});

export const updateTagSchema = z.object({
  name: z
    .string()
    .min(2, 'Tag name must be at least 2 characters')
    .max(30, 'Tag name cannot exceed 30 characters')
    .trim()
    .optional(),
});

export type CreateTagInput = z.infer<typeof createTagSchema>;
export type UpdateTagInput = z.infer<typeof updateTagSchema>;