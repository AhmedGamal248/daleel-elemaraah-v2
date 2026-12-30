import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";
import SectionTitle from "../components/ui/SectionTitle";
import ServiceCard from "../components/ui/ServiceCard";
import ProjectCard from "../components/ui/ProjectCard";
import StatsSection from "../components/ui/StatsSection";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./Home.module.css";
import heroImageOne from "../assets/1.webp";
import heroImageTwo from "../assets/2.webp";
import heroImageThree from "../assets/3.webp";

const heroImages = [heroImageOne, heroImageTwo, heroImageThree];

export default function Home() {
  const [activeHeroImage, setActiveHeroImage] = useState(0);
  const { translations, language } = useLanguage();
  const { companyInfo, stats, services, homeContent, ui, imageAlt } = translations;
  const featuredProjects = translations.projects
    .filter((project) => project.featured)
    .slice(0, 3);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveHeroImage((currentImage) => (currentImage + 1) % heroImages.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroImages} aria-hidden="true">
          {heroImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt=""
              className={`${styles.heroImage} ${index === activeHeroImage ? styles.activeHeroImage : ""}`}
            />
          ))}
        </div>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.heroBadge}>
              {homeContent.heroBadge}
            </span>
            <h1 className={styles.heroTitle}>
              {companyInfo.tagline}
            </h1>
            <p className={styles.heroDescription}>
              {companyInfo.description}
            </p>
            <div className={styles.heroActions}>
              <Button to="/projects" variant="accent" size="lg">
                {ui.viewProjects}
                <ArrowLeft className={`${styles.arrow} ${language === "en" ? styles.reverseArrow : ""}`} />
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className={styles.heroOutline}
              >
                {ui.contactUs}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <StatsSection stats={stats} light />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <FadeIn>
              <div className={styles.aboutImageWrap}>
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80"
                  alt={imageAlt.engineeringTeam}
                  className={styles.aboutImage}
                />
                <div className={styles.trustedOverlay}>
                  <p className={styles.trustedText}>{homeContent.trustedSince}</p>
                </div>
              </div>
            </FadeIn>

            <div>
              <SectionTitle
                subtitle={homeContent.aboutSubtitle}
                title={homeContent.aboutTitle}
                align="start"
              />
              <FadeIn delay={0.2}>
                <p className={styles.aboutText}>
                  {homeContent.aboutPreview}
                </p>
                <Button to="/about" variant="primary">
                  {homeContent.aboutCta}
                  <ArrowLeft className={`${styles.arrow} ${language === "en" ? styles.reverseArrow : ""}`} />
                </Button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.whiteSection}>
        <div className={styles.container}>
          <SectionTitle
            subtitle={homeContent.servicesSubtitle}
            title={homeContent.servicesTitle}
            description={homeContent.servicesDescription}
          />
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <FadeIn className={styles.sectionAction}>
            <Button to="/services" variant="secondary">
              {ui.viewAllServices}
              <ArrowLeft className={`${styles.arrow} ${language === "en" ? styles.reverseArrow : ""}`} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionTitle
            subtitle={homeContent.projectsSubtitle}
            title={homeContent.projectsTitle}
            description={homeContent.projectsDescription}
          />
          <div className={styles.projectsGrid}>
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
          <FadeIn className={styles.sectionAction}>
            <Button to="/projects" variant="primary">
              {ui.viewAllProjects}
              <ArrowLeft className={`${styles.arrow} ${language === "en" ? styles.reverseArrow : ""}`} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaDecoration}>
          <div className={styles.ctaGlowTop} />
          <div className={styles.ctaGlowBottom} />
        </div>
        <div className={styles.ctaContent}>
          <SectionTitle
            subtitle={homeContent.ctaSubtitle}
            title={homeContent.ctaTitle}
            description={homeContent.ctaDescription}
            light
          />
          <FadeIn delay={0.2}>
            <div className={styles.ctaActions}>
              <Button to="/contact" variant="accent" size="lg">
                {ui.contactToday}
              </Button>
              <Button
                to="/projects"
                variant="outline"
                size="lg"
                className={styles.heroOutline}
              >
                {ui.browseWork}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
