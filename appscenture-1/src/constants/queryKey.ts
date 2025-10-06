// This file contains constants used for query keys in data fetching.

export const queryKey = {
  posts: () => ['posts'],
  post: (slug: string) => ['post', slug],
};