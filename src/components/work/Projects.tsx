import { getPosts } from "@/utils/utils";
import { EditorialProjectCard } from "./EditorialProjectCard";
import styles from "./EditorialProjectCard.module.scss";

const projectDescriptions: Record<string, string> = {
  "sas": "Evolving the digital design system, translating a new brand identity into digital products and improving revenue-driven customer journeys.",
  "flow": "Exploring how a guided AI workflow can help designers make informed decisions while retaining creative ownership.",
  "float": "Refreshing the brand, website and product interface to simplify sign-up and support customer conversion.",
  "exparang": "Simplifying onboarding, clarifying product structure and establishing a more consistent visual foundation.",
  "youse": "Designing a coaching app from the ground up, bringing personal development methods into everyday routines.",
  "mcm": "Creating a brand identity, website and investor-facing materials for an early-stage private markets platform.",
  "netigate": "Establishing a consistent brand and scalable marketing design foundation during a period of growth.",
  "brides-unite": "Exploring how typography, grid systems and visual hierarchy shape a wedding magazine concept."
};

export function Projects({ current }: Readonly<{ current?: string }>) {
  const allProjects = getPosts().sort((a, b) => {
    const featuredOrder = ["sas", "flow"];
    const rank = (slug: string) => {
      const index = featuredOrder.indexOf(slug);
      return index === -1 ? featuredOrder.length : index;
    };
    return rank(a.slug) - rank(b.slug) ||
      new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });
  const currentIndex = allProjects.findIndex((post) => post.slug === current);
  const displayedProjects = current
    ? Array.from({ length: Math.min(2, Math.max(0, allProjects.length - 1)) }, (_, index) =>
        allProjects[(currentIndex + index + 1) % allProjects.length],
      )
    : allProjects;

  return (
    <div className={current ? `${styles.gallery} ${styles.nextGallery}` : styles.gallery}>
      {displayedProjects.map((post, index) => (
        <EditorialProjectCard
          key={post.slug}
          href={`/work/${post.slug}`}
          title={post.metadata.title}
          headline={post.slug === "sas"
            ? "Building a cohesive digital experience for SAS."
            : post.metadata.description || post.metadata.title}
          category={current ? post.metadata.projectDetails?.scope || post.metadata.subheading : undefined}
          description={current ? undefined : projectDescriptions[post.slug] || post.metadata.summary}
          image={post.metadata.images[0]}
          period={post.metadata.projectDetails?.timeline || post.metadata.publishedAt}
          priority={index === 0}
          showArrow={Boolean(current)}
        />
      ))}
    </div>
  );
}
