export const queryKey = {
  posts: () => ['posts'],
  post: (id: string) => ['post', id],
  users: () => ['users'],
  user: (id: string) => ['user', id],
};