import { z } from 'zod';

export const createPostSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'El nombre es obligatorio')
    .max(100, 'El nombre no puede superar los 100 caracteres'),
  description: z
    .string()
    .trim()
    .min(1, 'La descripción es obligatoria'),
});

export const deletePostParamsSchema = z.object({
  id: z.uuid('El ID del post no es válido'),
});
