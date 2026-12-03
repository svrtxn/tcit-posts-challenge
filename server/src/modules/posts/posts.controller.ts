import type { RequestHandler } from 'express';

import {
  createPost as createPostService,
  getAllPosts,
} from './posts.service.js';
import { createPostSchema } from './posts.schema.js';

export const listPosts: RequestHandler = async (_req, res) => {
  const posts = await getAllPosts();

  res.status(200).json(posts);
};

export const createPost: RequestHandler = async (req, res) => {
  const input = createPostSchema.parse(req.body);
  const post = await createPostService(input);

  res.status(201).json(post);
};