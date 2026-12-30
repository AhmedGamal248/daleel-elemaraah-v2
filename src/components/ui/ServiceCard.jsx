import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  HardHat,
  Zap,
  ClipboardList,
  Eye,
  Wrench,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import FadeIn from "../animations/FadeIn";
import { useLanguage } from "../../context/useLanguage";
import styles from "./ServiceCard.module.css";

const iconMap = {
  Building2,
  HardHat,
  Zap,
  ClipboardList,
  Eye,
  Wrench,
  ShieldCheck,
  MapPin,
};

export default function ServiceCard({ service, index = 0, detailed = false }) {
  const Icon = iconMap[service.icon] || Wrench;
  const { translations, language } = useLanguage();
  const { ui } = translations;

  return (
    <FadeIn delay={index * 0.1}>
      <div className={styles.card}>
        {detailed && (
          <div className={styles.imageWrap}>
            <img
              src={service.image}
              alt={service.title}
              className={styles.image}
            />
          </div>
        )}

        <div className={styles.content}>
          <div className={styles.serviceHeader}>
            <div className={styles.iconBox}>
              <Icon className={styles.icon} />
            </div>
            <div>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.description}>
                {detailed ? service.description : service.shortDescription}
              </p>
            </div>
          </div>

          {detailed && service.features && (
            <div className={styles.features}>
              <h4 className={styles.featuresTitle}>{ui.featuresTitle}</h4>
              <ul className={styles.featureList}>
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className={styles.feature}
                  >
                    <span className={styles.featureDot} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!detailed && (
            <Link
              to="/services"
              className={styles.learnMore}
            >
              {ui.learnMore}
              <ArrowLeft className={`${styles.arrow} ${language === "en" ? styles.arrowReverse : ""}`} />
            </Link>
          )}
        </div>
      </div>
    </FadeIn>
  );
}
