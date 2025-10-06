// This file exports TypeScript types and interfaces used throughout the project. 

export interface MetaProps {
  title: string;
  description: string;
  type: string;
  url: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  slug: string;
}

export interface QueryKey {
  posts: string;
}