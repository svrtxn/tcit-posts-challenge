import type { RequestHandler } from 'express';

import {
  createPost as createPostService,
  deletePost as deletePostService,
  getAllPosts,
} from './posts.service.js';
import { createPostSchema, postIdSchema } from './posts.schema.js';

export const listPosts: RequestHandler = async (_req, res) => {
  const posts = await getAllPosts();

  res.status(200).json(posts);
};

export const createPost: RequestHandler = async (req, res) => {
  const input = createPostSchema.parse(req.body);
  const post = await createPostService(input);

  res.status(201).json(post);
};

export const deletePost: RequestHandler = async (req, res) => {
  const id = postIdSchema.parse(req.params.id);
  const post = await deletePostService(id);

  if (!post) {
    res.status(404).json({ message: 'No se encontró el post' });
    return;
  }

  res.status(200).json(post);
};