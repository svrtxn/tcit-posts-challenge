import type { QueryResultRow } from 'pg';

import { pool } from '../../config/database.js';
import { mapPostFromDatabase } from './psots.mapper.js';
import type { CreatePostInput, Post } from './posts.types.js';

interface PostDatabaseRow extends QueryResultRow {
  id: string;
  name: string;
  description: string;
  created_at: Date;
}

export const getAllPosts = async (): Promise<Post[]> => {
  const result = await pool.query<PostDatabaseRow>(
    `SELECT id, name, description, created_at
    FROM posts
    ORDER BY created_at DESC`,
  );

  return result.rows.map(mapPostFromDatabase);
};

export const createPost = async (
  input: CreatePostInput,
): Promise<Post> => {
  const result = await pool.query<PostDatabaseRow>(
    `INSERT INTO posts (name, description)
    VALUES ($1, $2)
    RETURNING id, name, description, created_at`,
    [input.name, input.description],
  );

  const [createdPost] = result.rows;

  if (!createdPost) {
    throw new Error('No se pudo crear el post');
  }

  return mapPostFromDatabase(createdPost);
};

export const deletePost = async (id: string): Promise<Post | null> => {
  const result = await pool.query<PostDatabaseRow>(
    `DELETE FROM posts
    WHERE id = $1
    RETURNING id, name, description, created_at`,
    [id],
  );

  const [deletedPost] = result.rows;

  return deletedPost ? mapPostFromDatabase(deletedPost) : null;
};