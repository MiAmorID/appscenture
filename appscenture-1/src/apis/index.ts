// This file contains API functions for fetching data, such as posts.

import { filterPosts } from "../libs/utils/notion";

export const getPosts = async () => {
  // Fetch posts from an API or data source
  const response = await fetch("YOUR_API_ENDPOINT_HERE");
  const data = await response.json();
  
  // Process and return the posts
  return filterPosts(data);
};