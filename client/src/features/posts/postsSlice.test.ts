import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { getPosts } = vi.hoisted(() => ({
  getPosts: vi.fn(),
}));

vi.mock('./postsApi', () => ({
  createPost: vi.fn(),
  deletePost: vi.fn(),
  getPosts,
}));

import postsReducer, { fetchPosts } from './postsSlice';

describe('fetchPosts', () => {
  beforeEach(() => {
    getPosts.mockReset();
  });

  it('requests the full posts list only once while a request is in flight', async () => {
    getPosts.mockResolvedValue([]);
    const store = configureStore({
      reducer: { posts: postsReducer },
    });

    const firstRequest = store.dispatch(fetchPosts());
    const duplicateRequest = store.dispatch(fetchPosts());

    await Promise.all([firstRequest, duplicateRequest]);

    expect(getPosts).toHaveBeenCalledTimes(1);
  });
});
