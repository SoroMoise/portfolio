import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { defaultLocale, LOCALE_COOKIE, locales } from "./lib/i18n/config";

const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};

const localePattern = `(?<locale>${locales.join("|")})`;

/**
 * In production the Worker (`worker/index.ts`) sends `/` to `/fr` or `/en`,
 * but `next dev` does not run it, so without this `/` is a 404 locally. Same
 * order as the Worker: the `NEXT_LOCALE` cookie, then the browser's first
 * language, then the default. Dev only: a static export has no redirects.
 */
const devNextConfig: NextConfig = {
  ...nextConfig,
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "cookie", key: LOCALE_COOKIE, value: localePattern }],
        destination: "/:locale",
        permanent: false,
      },
      {
        source: "/",
        has: [{ type: "header", key: "accept-language", value: `${localePattern}(?:[-;,].*)?` }],
        destination: "/:locale",
        permanent: false,
      },
      { source: "/", destination: `/${defaultLocale}`, permanent: false },
    ];
  },
};

export default function config(phase: string): NextConfig {
  return phase === PHASE_DEVELOPMENT_SERVER ? devNextConfig : nextConfig;
}
