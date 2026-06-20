// TypeScript interfaces/types for "Curious Mind" blog
// Re-export types from config.ts to avoid duplication
export type { NavLink, AuthorConfig, SocialLinks, SiteConfigType } from './config';

// Article related types
export interface CategoryRef {
  id: string;
  name: string;
  slug: string;
  color: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: CategoryRef;
  coverImage: string;
  publishedDate: string;
  updatedDate?: string;
  readingTime: number;
  tags: string[];
  featured: boolean;
}

export interface ArticleFrontmatter {
  title: string;
  description: string;
  category: string;
  date: string;
  coverImage: string;
  featured: boolean;
  tags?: string[];
}

// Category types
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  description: string;
  articleCount: number;
}

// Newsletter
export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  isActive: boolean;
}

// Form states
export type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export interface NewsletterFormState {
  email: string;
  status: FormStatus;
  message: string | null;
}

// Project type (for projects page)
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
  github?: string;
  image?: string;
}
