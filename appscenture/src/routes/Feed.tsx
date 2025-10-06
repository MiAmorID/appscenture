import React from 'react';
import { getPosts } from '../apis';
import { useQuery } from '@tanstack/react-query';
import { queryKey } from '../constants/queryKey';

const Feed: React.FC = () => {
  const { data: posts, isLoading, error } = useQuery(queryKey.posts(), getPosts);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading posts</div>;

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Feed;