import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: 'Los datos enviados no son válidos',
      errors: error.issues.map((issue) => issue.message),
    });
    return;
  }

  console.error('Error al procesar la solicitud:', error);
  res.status(500).json({ message: 'Ocurrió un error interno' });
};