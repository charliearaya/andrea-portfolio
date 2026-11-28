import { getPosts } from "@/utils/utils";
import { EditorialProjectCard } from "./EditorialProjectCard";
import styles from "./EditorialProjectCard.module.scss";

const projectKeywords: Record<string, string> = {
  "sas": "Design System · Digital Rebranding · Revenue-driven UX",
  "flow": "AI Confidence · UX Research · AI-assisted Prototyping",
  "float": "Brand Refresh · Product Redesign · Conversion Optimisation",
  "exparang": "Onboarding Optimisation · Information Architecture · UI Redesign",
  "youse": "Product Concept · Personalisation · App Design",
  "mcm": "Brand Identity · Website Design · Investor Communication",
  "netigate": "Brand Consistency · Marketing Design · Scalable Design Foundations",
  "brides-unite": "Editorial Design · Typography · Grid Systems",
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
          category={projectKeywords[post.slug] || post.metadata.projectDetails?.scope || post.metadata.subheading}
          image={post.metadata.images[0]}
          period={post.metadata.projectDetails?.timeline || post.metadata.publishedAt}
          priority={index === 0}
          showArrow={Boolean(current)}
        />
      ))}
    </div>
  );
}
