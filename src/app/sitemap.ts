import type { MetadataRoute } from "next";

const siteUrl = "https://shir-kanevsky-website.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/book", "/lectures", "/writing-guidance", "/about", "/contact"];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
