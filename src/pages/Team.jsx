import SectionTitle from "../components/ui/SectionTitle";
import TeamCard from "../components/ui/TeamCard";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./Team.module.css";

export default function Team() {
  const { translations } = useLanguage();
  const { teamMembers, teamPage } = translations;

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.badge}>
              {teamPage.badge}
            </span>
            <h1 className={styles.heroTitle}>
              {teamPage.title}
            </h1>
            <p className={styles.heroDescription}>{teamPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <SectionTitle
            subtitle={teamPage.sectionSubtitle}
            title={teamPage.sectionTitle}
            description={teamPage.sectionDescription}
          />
          <div className={styles.grid}>
            {teamMembers.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
