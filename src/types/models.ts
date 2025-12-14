export interface User {
  id: number;
  email: string;
  name: string;
  bio?: string;
  profile_picture?: string;
  role: 'admin' | 'author' | 'reader';
  social_links?: Record<string, string>;
  created_at: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featured_image?: string;
  status: 'draft' | 'published' | 'archived';
  author_id: number;
  view_count: number;
  like_count: number;
  published_at: string;
  created_at: string;
  author?: User;
}
