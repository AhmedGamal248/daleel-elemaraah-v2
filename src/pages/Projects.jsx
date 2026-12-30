import { useState } from "react";
import SectionTitle from "../components/ui/SectionTitle";
import ProjectCard from "../components/ui/ProjectCard";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./Projects.module.css";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { translations } = useLanguage();
  const { projects, projectCategories, projectsPage, ui } = translations;

  const hasProjectsInCategory = projects.some(
    (project) => project.category === activeCategory,
  );
  const filteredProjects =
    activeCategory === "all" || !hasProjectsInCategory
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.badge}>
              {projectsPage.badge}
            </span>
            <h1 className={styles.heroTitle}>
              {projectsPage.title}
            </h1>
            <p className={styles.heroDescription}>{projectsPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionTitle
            subtitle={projectsPage.sectionSubtitle}
            title={projectsPage.sectionTitle}
            description={projectsPage.sectionDescription}
          />

          <FadeIn className={styles.filters}>
            {projectCategories.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                className={`${styles.filter} ${activeCategory === key ? styles.activeFilter : ""}`}
              >
                {label}
              </button>
            ))}
          </FadeIn>

          <div className={styles.grid}>
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className={styles.emptyState}>{ui.noProjectsFound}</p>
          )}
        </div>
      </section>
    </>
  );
}
