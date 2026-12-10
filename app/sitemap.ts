import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://exammate-five.vercel.app/", priority: 1 }];
}
