import { siteConfig } from "@/data/site-config";

function productionUrl(domain: string) {
  if (!domain) return undefined;

  const url = new URL(domain);
  if (url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL harus berupa URL HTTPS domain produksi tanpa path, query, atau fragmen.");
  }
  return url;
}

const isVercelProduction = process.env.VERCEL_ENV === "production";
const productionHost = isVercelProduction && process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

export const siteUrl = productionUrl(
  siteConfig.domain || (productionHost ? `https://${productionHost}` : ""),
);

if (isVercelProduction && !siteUrl) {
  console.warn(
    "[SEO] NEXT_PUBLIC_SITE_URL dan VERCEL_PROJECT_PRODUCTION_URL kosong di Vercel Production. " +
    "Canonical, og:image, URL dan logo JSON-LD, serta tautan sitemap di robots.txt " +
    "tidak akan diterbitkan. Sitemap.xml akan kosong. Atur NEXT_PUBLIC_SITE_URL sebelum build.",
  );
}
