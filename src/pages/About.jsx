import { Target, Eye, Award, Shield, Leaf } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./About.module.css";

const valueIcons = [Award, Eye, Shield, Target, Leaf];

export default function About() {
  const { translations } = useLanguage();
  const { aboutContent, aboutPage, imageAlt } = translations;

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.badge}>
              {aboutPage.badge}
            </span>
            <h1 className={styles.heroTitle}>
              {aboutPage.title}
            </h1>
            <p className={styles.heroDescription}>{aboutPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div>
              <SectionTitle
                subtitle={aboutPage.storySubtitle}
                title={aboutPage.storyTitle}
                align="start"
              />
              <FadeIn delay={0.1}>
                <p className={styles.storyText}>
                  {aboutContent.story}
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <div className={styles.officeImageWrap}>
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=900&q=80"
                  alt={imageAlt.engineeringOffice}
                  className={styles.officeImage}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className={styles.whiteSection}>
        <div className={styles.container}>
          <div className={styles.visionGrid}>
            <FadeIn>
              <div className={styles.visionCard}>
                <Eye className={styles.valueIcon} />
                <h3 className={styles.valueTitle}>{aboutPage.visionTitle}</h3>
                <p className={styles.valueText}>{aboutContent.vision}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className={styles.missionCard}>
                <Target className={styles.valueIcon} />
                <h3 className={styles.valueTitle}>{aboutPage.missionTitle}</h3>
                <p className={styles.valueText}>{aboutContent.mission}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionTitle
            subtitle={aboutPage.valuesSubtitle}
            title={aboutPage.valuesTitle}
            description={aboutPage.valuesDescription}
          />
          <div className={styles.valuesGrid}>
            {aboutContent.values.map((value, index) => {
              const Icon = valueIcons[index] || Award;
              return (
                <FadeIn key={value.title} delay={index * 0.1}>
                  <div className={styles.valueCard}>
                    <div className={styles.valueIconWrap}>
                      <Icon className={styles.smallValueIcon} />
                    </div>
                    <h3 className={styles.valueCardTitle}>{value.title}</h3>
                    <p className={styles.valueCardText}>
                      {value.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.whiteSection}>
        <div className={styles.timelineContainer}>
          <SectionTitle
            subtitle={aboutPage.timelineSubtitle}
            title={aboutPage.timelineTitle}
            description={aboutPage.timelineDescription}
          />
          <div className={styles.timeline}>
            <div className={styles.timelineLine} />
            {aboutContent.timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.1}>
                <div
                  className={`${styles.timelineRow} ${index % 2 === 0 ? styles.timelineReverse : ""}`}
                >
                  <div className={styles.timelineSpacer} />
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <span
                      className={styles.timelineYear}
                      dir="ltr"
                    >
                      {item.year}
                    </span>
                    <p className={styles.timelineEvent}>{item.event}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
