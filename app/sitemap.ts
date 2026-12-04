import type { MetadataRoute } from "next";

const BASE_URL = "https://your-domain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = [
    "webhook-engine",
    "durable-log-cache-engine",
    "automation-engine",
    "agent-harness",
    "deepguard",
    "task-scheduler",
  ];

  return [
    {
      url: BASE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((slug) => ({
      url: `${BASE_URL}/projects/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}