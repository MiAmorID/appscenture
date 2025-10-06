import React from 'react';
import Head from 'next/head';

interface MetaConfigProps {
  title: string;
  description: string;
  type?: string;
  url?: string;
}

const MetaConfig: React.FC<MetaConfigProps> = ({ title, description, type = 'website', url }) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content={type} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </Head>
  );
};

export default MetaConfig;