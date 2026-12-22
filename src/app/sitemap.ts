import type { MetadataRoute } from "next";

const siteUrl = "https://shir-kanevsky-website.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/book", "/lectures", "/writing-guidance", "/about", "/contact"];
  const englishRoutes = routes.map((route) => `/en${route}`);
  return [...routes, ...englishRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
    alternates: {
      languages: {
        he: `${siteUrl}${route.replace(/^\/en/, "")}`,
        en: `${siteUrl}${route.startsWith("/en") ? route : `/en${route}`}`,
      },
    },
  }));
}
