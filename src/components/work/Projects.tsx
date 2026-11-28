import { getPosts } from "@/utils/utils";
import { EditorialProjectCard } from "./EditorialProjectCard";
import styles from "./EditorialProjectCard.module.scss";

export function Projects({ current }: Readonly<{ current?: string }>) {
  const allProjects = getPosts().sort(
    (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
  );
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
          category={post.metadata.projectDetails?.scope || post.metadata.subheading}
          image={post.metadata.images[0]}
          period={post.metadata.projectDetails?.timeline || post.metadata.publishedAt}
          priority={index === 0}
          showArrow={Boolean(current)}
        />
      ))}
    </div>
  );
}
