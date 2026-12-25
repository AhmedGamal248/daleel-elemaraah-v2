import FadeIn from "../animations/FadeIn";
import styles from "./StatsSection.module.css";

export default function StatsSection({ stats, light = false }) {
  return (
    <section className={`${styles.stats} ${light ? styles.light : styles.regular}`}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1} className={styles.item}>
              <div className={`${styles.value} ${light ? styles.accentValue : styles.primaryValue}`}>
                {stat.value}
              </div>
              <div className={`${styles.label} ${light ? styles.lightLabel : styles.regularLabel}`}>
                {stat.label}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
