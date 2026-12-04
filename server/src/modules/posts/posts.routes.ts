import { Router } from 'express';

import { createPost, listPosts } from './posts.controller.js';

export const postsRouter = Router();

postsRouter.get('/', listPosts);
postsRouter.post('/', createPost);