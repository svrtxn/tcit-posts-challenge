
import type { QueryResultRow } from 'pg';

import type { Post } from './posts.types.js';

interface PostDatabaseRow extends QueryResultRow {
  id: string;
  name: string;
  description: string;
  created_at: Date;
}

export const mapPostFromDatabase = (
  row: PostDatabaseRow,
): Post => ({
  id: row.id,
  name: row.name,
  description: row.description,
  createdAt: row.created_at.toISOString(),
});
