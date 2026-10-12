import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getInstructors, getProgramHref, getPrograms } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, instructors] = await Promise.all([getPrograms(), getInstructors()]);
  const programPaths = await Promise.all(programs.map((program) => getProgramHref(program)));

  const staticPaths = [
    "/",
    "/about",
    "/programs",
    "/kids",
    "/instructors",
    "/campus",
    "/booking",
    "/contact",
    ...(site.services.corporateTraining ? ["/corporate-training"] : []),
    ...(site.services.certificates ? ["/certificates"] : []),
    "/privacy",
    "/terms",
    "/credits",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : path === "/programs" ? 0.9 : 0.6,
    })),
    ...programPaths
      .filter((path) => path.startsWith("/programs/"))
      .map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...instructors.map((instructor) => ({
      url: absoluteUrl(`/instructors/${instructor.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
