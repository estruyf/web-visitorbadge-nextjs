import Head from 'next/head';
import * as React from 'react';
import { SITE_NAME, SITE_URL } from '../lib/site';

export interface ISeoProps {
  title: string;
  description: string;
  /** Path on SITE_URL, for example "/" or "/status". */
  path: string;
  noindex?: boolean;
  jsonLd?: object;
}

export const Seo: React.FunctionComponent<ISeoProps> = ({ title, description, path, noindex, jsonLd }) => {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/og-image.png`;
  const imageAlt = 'Visitor Badge: visitor counters for your GitHub profile, README and website';

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={url} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </Head>
  );
};
