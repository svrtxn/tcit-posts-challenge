import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';

import {
  createPost as createPostRequest,
  getPosts,
} from './postsApi';
import type { CreatePostInput, Post } from './posts.types';

interface PostsState {
  items: Post[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  createError: string | null;
}

const initialState: PostsState = {
  items: [],
  status: 'idle',
  error: null,
  createStatus: 'idle',
  createError: null,
};

export const fetchPosts = createAsyncThunk<
  Post[],
  void,
  { state: { posts: PostsState } }
>(
  'posts/fetchPosts',
  async () => getPosts(),
  {
    condition: (_argument, { getState }) =>
      getState().posts.status === 'idle',
  },
);

export const submitPost = createAsyncThunk<
  Post,
  CreatePostInput,
  { state: { posts: PostsState } }
>(
  'posts/submitPost',
  async (input) => createPostRequest(input),
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.items = action.payload;
      state.status = 'succeeded';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.error.message ?? 'No se pudieron cargar los posts';
      })
      .addCase(submitPost.pending, (state) => {
        state.createStatus = 'loading';
        state.createError = null;
      })
      .addCase(submitPost.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.createStatus = 'succeeded';
      })
      .addCase(submitPost.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError =
          action.error.message ?? 'No se pudo crear el post';
      });
  },
});

export const { setPosts } = postsSlice.actions;
export default postsSlice.reducer;
