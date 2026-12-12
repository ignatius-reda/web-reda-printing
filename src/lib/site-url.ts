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

export const siteUrl = productionUrl(siteConfig.domain);
