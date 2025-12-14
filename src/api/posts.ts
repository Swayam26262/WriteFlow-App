import { apiClient } from '@/api/client';
import type { Post } from '@/types/models';

export type GetPostsParams = {
  page: number;
  limit: number;
  q?: string;
  category?: string;
  tag?: string;
};

export async function getPosts(params: GetPostsParams): Promise<Post[]> {
  const { data } = await apiClient.get<Post[]>('/api/posts', { params });
  return data;
}

export async function getPostById(id: number): Promise<Post> {
  const { data } = await apiClient.get<Post>(`/api/posts/${id}`);
  return data;
}

export type CreatePostBody = {
  title: string;
  content: string;
  status: 'draft' | 'published' | 'archived';
};

export async function createPost(body: CreatePostBody): Promise<Post> {
  const { data } = await apiClient.post<Post>('/api/posts', body);
  return data;
}

export type UpdatePostBody = Partial<CreatePostBody>;

export async function updatePost(id: number, body: UpdatePostBody): Promise<Post> {
  const { data } = await apiClient.put<Post>(`/api/posts/${id}`, body);
  return data;
}

export async function deletePost(id: number): Promise<void> {
  await apiClient.delete(`/api/posts/${id}`);
}

export async function incrementPostView(id: number): Promise<void> {
  await apiClient.post(`/api/posts/${id}`);
}
