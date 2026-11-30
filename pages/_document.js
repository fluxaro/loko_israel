import { Html, Head, Main, NextScript } from 'next/document';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://israelloko.vercel.app';

const ogImageUrl = `${siteUrl}/og-image.png`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="Loko Israel – Software Engineer building production web apps, AI platforms & scalable backend systems." />
        <meta name="keywords" content="Loko Israel, Software Engineer, React, Next.js, TypeScript, Python, Go, Kubernetes, Portfolio" />
        <meta name="theme-color" content="#f5f2ec" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Loko Israel" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content="Loko Israel | Software Engineer" />
        <meta property="og:description" content="Engineering production web apps, AI platforms & scalable backend systems." />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Loko Israel — Software Engineer Portfolio" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Loko Israel | Software Engineer" />
        <meta name="twitter:description" content="Engineering production web apps, AI platforms & scalable backend systems." />
        <meta name="twitter:image" content={ogImageUrl} />
        <meta name="twitter:image:alt" content="Loko Israel — Software Engineer Portfolio" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
