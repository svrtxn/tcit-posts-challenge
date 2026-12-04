export interface Post {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface CreatePostInput {
  name: string;
  description: string;
}
