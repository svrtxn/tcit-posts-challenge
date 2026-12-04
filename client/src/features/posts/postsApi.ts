import type { CreatePostInput, Post } from './posts.types';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'
).replace(/\/+$/, '');
const POSTS_URL = `${API_BASE_URL}/posts`;

const getErrorMessage = async (response: Response): Promise<string> => {
  const body: unknown = await response.json();

  if (
    typeof body === 'object' &&
    body !== null &&
    'message' in body &&
    typeof body.message === 'string'
  ) {
    return body.message;
  }

  return 'No se pudo completar la solicitud';
};

export const getPosts = async (): Promise<Post[]> => {
  const response = await fetch(POSTS_URL, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
};

export const createPost = async (
  input: CreatePostInput,
): Promise<Post> => {
  const response = await fetch(POSTS_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
};

export const deletePost = async (id: string): Promise<Post> => {
  const response = await fetch(`${POSTS_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return response.json();
};
