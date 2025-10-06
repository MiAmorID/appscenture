// This file defines TypeScript types used throughout the application.

export interface Meta {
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
  author: string;
}

export interface Config {
  blog: {
    title: string;
    description: string;
  };
  link: string;
  revalidateTime: number;
}