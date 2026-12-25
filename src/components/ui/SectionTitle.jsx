import FadeIn from "../animations/FadeIn";
import styles from "./SectionTitle.module.css";

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = "center",
  light = false,
}) {
  const alignment = {
    center: styles.center,
    start: styles.start,
    end: styles.end,
  }[align] || styles.center;

  return (
    <FadeIn className={`${styles.sectionTitle} ${alignment}`}>
      {subtitle && (
        <span className={`${styles.subtitle} ${light ? styles.lightSubtitle : styles.darkSubtitle}`}>
          {subtitle}
        </span>
      )}
      <h2 className={`${styles.title} ${light ? styles.lightText : styles.darkText}`}>
        {title}
      </h2>
      {description && (
        <p className={`${styles.description} ${light ? styles.lightDescription : styles.darkDescription}`}>
          {description}
        </p>
      )}
      <div className={`${styles.underline} ${align === "center" ? styles.centerUnderline : ""} ${align === "end" ? styles.endUnderline : ""}`} />
    </FadeIn>
  );
}
