import { getPosts as fetchPosts } from "../apis"; // Adjust the import path as necessary
import { filterPosts } from "src/libs/utils/notion";

export const getPosts = async () => {
  const posts = await fetchPosts();
  return filterPosts(posts);
};