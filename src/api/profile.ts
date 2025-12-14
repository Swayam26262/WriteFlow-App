import { apiClient } from '@/api/client';
import type { User } from '@/types/models';

export async function getProfile(): Promise<User> {
  const { data } = await apiClient.get<User>('/api/profile');
  return data;
}

export type UpdateProfileBody = {
  name?: string;
  bio?: string;
  profile_picture?: string;
  social_links?: Record<string, string>;
};

export async function updateProfile(body: UpdateProfileBody): Promise<User> {
  const { data } = await apiClient.put<User>('/api/profile', body);
  return data;
}
