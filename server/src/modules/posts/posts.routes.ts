import { Router } from 'express';

import {
  createPost,
  deletePost,
  listPosts,
} from './posts.controller.js';

export const postsRouter = Router();

postsRouter.get('/', listPosts);
postsRouter.post('/', createPost);
postsRouter.delete('/:id', deletePost);