import { allLessons, course } from "@/content";
import { site } from "./site";

/** Course structured data for search engines. Rendered on the home page. */
export const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: `${course.title}: zero to job-ready in 24 weeks`,
  description: site.description,
  url: site.url,
  provider: { "@type": "Person", name: site.author.name, url: site.author.url },
  isAccessibleForFree: true,
  educationalLevel: "Beginner",
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT12H/week" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD", category: "Free" },
  inLanguage: "en",
  numberOfLessons: allLessons.length,
  teaches: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Next.js", "Node.js", "SQL", "Authentication", "AI APIs"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: { "@type": "Person", name: site.author.name, url: site.author.url },
};

