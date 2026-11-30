import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="Loko Israel – Full-Stack Software Developer engineering production web apps, AI platforms & scalable backend systems." />
        <meta name="keywords" content="Loko Israel, Full-Stack Developer, React, Next.js, TypeScript, Python, Go, Kubernetes, Portfolio" />
        <meta name="theme-color" content="#f5f2ec" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Loko Israel | Full-Stack Software Developer" />
        <meta property="og:description" content="Engineering production web apps, AI platforms & scalable backend systems." />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Loko Israel — Full-Stack Software Developer Portfolio" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Loko Israel | Full-Stack Software Developer" />
        <meta name="twitter:description" content="Engineering production web apps, AI platforms & scalable backend systems." />
        <meta name="twitter:image" content="/og-image.png" />
        <meta name="twitter:image:alt" content="Loko Israel — Full-Stack Software Developer Portfolio" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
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
