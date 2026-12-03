import {
  createPost as createPostInRepository,
  getAllPosts as getAllPostsFromRepository,
} from './posts.repository.js';
import type { CreatePostInput, Post } from './posts.types.js';

export const getAllPosts = (): Promise<Post[]> =>
  getAllPostsFromRepository();

export const createPost = (
  input: CreatePostInput,
): Promise<Post> => createPostInRepository(input);