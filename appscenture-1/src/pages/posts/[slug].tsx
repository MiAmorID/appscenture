import { useEffect, useState } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import { getPosts } from "../../apis";
import { filterPosts } from "../../libs/utils/notion";
import MetaConfig from "src/components/MetaConfig";
import DiscordWidget from "src/components/DiscordWidget";

const PostPage = ({ post }) => {
  const meta = {
    title: post.title,
    description: post.description,
    type: "article",
    url: `https://yourwebsite.com/posts/${post.slug}`,
  };

  return (
    <>
      <MetaConfig {...meta} />
      <article>
        <h1>{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      <DiscordWidget />
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const posts = filterPosts(await getPosts());
  const post = posts.find((p) => p.slug === params.slug);

  return {
    props: {
      post,
    },
  };
};

export default PostPage;