import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';

import {
  createPost as createPostRequest,
  deletePost as deletePostRequest,
  getPosts,
} from './postsApi';
import type { CreatePostInput, Post } from './posts.types';

interface PostsState {
  items: Post[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  createError: string | null;
  deletingIds: string[];
  deleteError: string | null;
}

const initialState: PostsState = {
  items: [],
  status: 'idle',
  error: null,
  createStatus: 'idle',
  createError: null,
  deletingIds: [],
  deleteError: null,
};

export const fetchPosts = createAsyncThunk<
  Post[],
  void,
  { state: { posts: PostsState } }
>(
  'posts/fetchPosts',
  async () => getPosts(),
  {
    condition: (_argument, { getState }) => {
      const { status } = getState().posts;
      return status === 'idle' || status === 'failed';
    },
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

export const removePost = createAsyncThunk<Post, string>(
  'posts/removePost',
  async (id) => deletePostRequest(id),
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
      })
      .addCase(removePost.pending, (state, action) => {
        if (!state.deletingIds.includes(action.meta.arg)) {
          state.deletingIds.push(action.meta.arg);
        }
        state.deleteError = null;
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (post) => post.id !== action.payload.id,
        );
        state.deletingIds = state.deletingIds.filter(
          (id) => id !== action.payload.id,
        );
      })
      .addCase(removePost.rejected, (state, action) => {
        state.deletingIds = state.deletingIds.filter(
          (id) => id !== action.meta.arg,
        );
        state.deleteError =
          action.error.message ?? 'No se pudo eliminar el post';
      });
  },
});

export const { setPosts } = postsSlice.actions;
export default postsSlice.reducer;
