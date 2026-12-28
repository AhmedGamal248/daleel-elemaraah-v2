import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, Tag } from "lucide-react";
import FadeIn from "../components/animations/FadeIn";
import Button from "../components/ui/Button";
import { useLanguage } from "../context/useLanguage";
import styles from "./ProjectDetails.module.css";

export default function ProjectDetails() {
  const { id } = useParams();
  const { translations, language } = useLanguage();
  const { projects, categoryLabels, projectDetailsPage, ui, imageAlt } = translations;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const categoryLabel = categoryLabels[project.category] || project.category;

  return (
    <>
      <section className={styles.hero}>
        <img
          src={project.coverImage}
          alt={project.title}
          className={styles.coverImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <FadeIn>
            <Link
              to="/projects"
              className={styles.backLink}
            >
              <ArrowRight className={`${styles.backIcon} ${language === "en" ? styles.reverseIcon : ""}`} />
              {ui.backToProjects}
            </Link>
            <span className={styles.category}>
              {categoryLabel}
            </span>
            <h1 className={styles.title}>
              {project.title}
            </h1>
            <div className={styles.metadata}>
              {project.location && (
                <span className={styles.metadataItem}>
                  <MapPin className={styles.metadataIcon} />
                  {project.location}
                </span>
              )}
              {project.year && (
                <span className={styles.metadataItem} dir="ltr">
                  <Calendar className={styles.metadataIcon} />
                  {project.year}
                </span>
              )}
              <span className={styles.metadataItem}>
                <Tag className={styles.metadataIcon} />
                {categoryLabel}
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>
            <div className={styles.mainColumn}>
              <FadeIn>
                <h2 className={styles.sectionTitle}>
                  {projectDetailsPage.overview}
                </h2>
                <p className={styles.overview}>
                  {project.description}
                </p>
              </FadeIn>

              {project.scopeOfWork?.length > 0 && (
                <FadeIn delay={0.1}>
                  <h2 className={styles.sectionTitle}>
                    {projectDetailsPage.scope}
                  </h2>
                  <ul className={styles.scopeList}>
                    {project.scopeOfWork.map((item) => (
                      <li key={item} className={styles.scopeItem}>
                        <span className={styles.scopeDot} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              )}

              {project.gallery.length > 0 && (
                <FadeIn delay={0.2}>
                  <h2 className={styles.galleryTitle}>
                    {projectDetailsPage.gallery}
                  </h2>
                  <div className={styles.gallery}>
                    {project.gallery.map((image, index) => (
                      <div
                        key={image}
                        className={styles.galleryItem}
                      >
                        <img
                          src={image}
                          alt={imageAlt.projectImage(project.title, index)}
                          className={styles.galleryImage}
                        />
                      </div>
                    ))}
                  </div>
                </FadeIn>
              )}
            </div>

            <div>
              <FadeIn delay={0.15} className={styles.sidebar}>
                <div className={styles.infoCard}>
                  {project.technologies?.length > 0 && (
                    <>
                      <h3 className={styles.infoTitle}>
                        {projectDetailsPage.technologies}
                      </h3>
                      <div className={styles.technologies}>
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={styles.technology}
                            dir="ltr"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  <div className={styles.projectFacts}>
                    {project.location && (
                      <div>
                        <span className={styles.factLabel}>
                          {projectDetailsPage.location}
                        </span>
                        <p className={styles.factValue}>{project.location}</p>
                      </div>
                    )}
                    {project.year && (
                      <div>
                        <span className={styles.factLabel}>
                          {projectDetailsPage.year}
                        </span>
                        <p className={styles.factValue} dir="ltr">
                          {project.year}
                        </p>
                      </div>
                    )}
                    <div>
                      <span className={styles.factLabel}>
                        {projectDetailsPage.category}
                      </span>
                      <p className={styles.factValue}>{categoryLabel}</p>
                    </div>
                  </div>

                  <div className={styles.contactButton}>
                    <Button to="/contact" variant="primary" className={styles.fullWidth}>
                      {ui.startSimilarProject}
                    </Button>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
