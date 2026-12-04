import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { query } = vi.hoisted(() => ({
  query: vi.fn(),
}));

vi.mock('../dist/config/database.js', () => ({
  pool: { query },
}));

const { createApp } = await import('../dist/app.js');
const app = createApp();

describe('DELETE /api/posts/:id', () => {
  beforeEach(() => {
    query.mockReset();
  });

  it('deletes a post and returns it', async () => {
    const id = '18a0ce40-5896-4f21-a56f-dc55ab6d1a42';
    const createdAt = new Date('2026-12-04T00:00:00.000Z');
    query.mockResolvedValue({
      rows: [
        {
          id,
          name: 'Post de prueba',
          description: 'Descripción',
          created_at: createdAt,
        },
      ],
    });

    const response = await request(app)
      .delete(`/api/posts/${id}`)
      .expect(200);

    expect(response.body).toEqual({
      id,
      name: 'Post de prueba',
      description: 'Descripción',
      createdAt: createdAt.toISOString(),
    });
    expect(query).toHaveBeenCalledWith(
      expect.stringContaining('DELETE FROM posts'),
      [id],
    );
  });

  it('returns 404 when the post does not exist', async () => {
    query.mockResolvedValue({ rows: [] });

    const response = await request(app)
      .delete('/api/posts/18a0ce40-5896-4f21-a56f-dc55ab6d1a42')
      .expect(404);

    expect(response.body).toEqual({ message: 'No se encontró el post' });
  });

  it('rejects an invalid post ID', async () => {
    const response = await request(app)
      .delete('/api/posts/not-a-uuid')
      .expect(400);

    expect(response.body.message).toBe('Los datos enviados no son válidos');
    expect(query).not.toHaveBeenCalled();
  });
});
