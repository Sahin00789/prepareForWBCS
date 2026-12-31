import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { EXAMS, getAllReadyTopics } from "@/data/exams";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const exam of EXAMS) {
    if (exam.status !== "ready") continue;
    entries.push({
      url: `${SITE.url}/exams/${exam.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
    for (const subject of exam.subjects) {
      if (subject.status !== "ready") continue;
      entries.push({
        url: `${SITE.url}/exams/${exam.slug}/${subject.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  }

  for (const item of getAllReadyTopics()) {
    entries.push({
      url: `${SITE.url}${item.href}`,
      lastModified: new Date(item.topic.lastUpdated),
      changeFrequency: "monthly",
      priority: 0.95,
    });
  }

  return entries;
}
