import SectionTitle from "../components/ui/SectionTitle";
import ServiceCard from "../components/ui/ServiceCard";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./Services.module.css";

export default function Services() {
  const { translations } = useLanguage();
  const { services, servicesPage } = translations;

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.badge}>
              {servicesPage.badge}
            </span>
            <h1 className={styles.heroTitle}>
              {servicesPage.title}
            </h1>
            <p className={styles.heroDescription}>{servicesPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionTitle
            subtitle={servicesPage.sectionSubtitle}
            title={servicesPage.sectionTitle}
            description={servicesPage.sectionDescription}
          />
          <div className={styles.grid}>
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                detailed
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
