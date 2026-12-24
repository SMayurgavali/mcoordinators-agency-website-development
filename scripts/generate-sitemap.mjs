import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const envFiles = [".env.production", ".env"];
let siteUrl = process.env.VITE_SITE_URL?.trim();

for (const file of envFiles) {
  if (siteUrl) break;
  try {
    const text = await readFile(resolve(file), "utf8");
    siteUrl = text
      .split(/\r?\n/)
      .find((line) => line.startsWith("VITE_SITE_URL="))
      ?.slice("VITE_SITE_URL=".length)
      .trim()
      .replace(/^["']|["']$/g, "");
  } catch {
    // The env file is optional until a domain is configured.
  }
}

if (!siteUrl) {
  console.log("Skipping sitemap generation: set VITE_SITE_URL.");
  process.exit(0);
}

const baseUrl = siteUrl.replace(/\/+$/, "");
const routes = ["/", "/about", "/services", "/industries", "/contact"];
const urls = routes
  .map((route) => `  <url><loc>${baseUrl}${route}</loc></url>`)
  .join("\n");

await writeFile(
  resolve("public/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(
  resolve("public/robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`,
);
console.log(`Generated sitemap for ${baseUrl}.`);
