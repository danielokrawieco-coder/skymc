import { Html, Head, Main, NextScript } from "next/document";
import { brand } from "@/configs/brand";

export default function Document() {
  return (
    <Html lang={brand.lang} className="scroll-smooth">
      <Head>
        <link rel="preload" href="/fonts/tektur-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
