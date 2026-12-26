import { site } from "../site.config";
export const GET = () => new Response(site.launched ? `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap-index.xml\n` : "User-agent: *\nDisallow: /\n");
