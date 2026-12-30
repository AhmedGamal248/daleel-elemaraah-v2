import { Link } from "react-router-dom";
import FadeIn from "../animations/FadeIn";
import { useLanguage } from "../../context/useLanguage";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, index = 0 }) {
  const { translations } = useLanguage();
  const { categoryLabels } = translations;
  const categoryLabel = categoryLabels[project.category] || project.category;

  return (
    <FadeIn delay={index * 0.03}>
      <Link to={`/projects/${project.id}`} className={styles.card}>
        <div className={styles.imageWrap}>
          <img
            src={project.coverImage}
            alt={project.title}
            className={styles.image}
          />
          <span className={styles.category}>{categoryLabel}</span>
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.description}>{project.shortDescription}</p>
        </div>
      </Link>
    </FadeIn>
  );
}
