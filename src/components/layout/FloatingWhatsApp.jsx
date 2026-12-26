import { useLanguage } from "../../context/useLanguage";
import WhatsAppIcon from "../ui/WhatsAppIcon";
import { getWhatsAppUrl } from "../../utils/whatsapp";
import styles from "./FloatingWhatsApp.module.css";

export default function FloatingWhatsApp() {
  const { language, translations } = useLanguage();
  const { companyInfo } = translations;

  return (
    <a
      href={getWhatsAppUrl(companyInfo.phone)}
      className={styles.button}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        language === "ar" ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"
      }
    >
      <WhatsAppIcon className={styles.icon} />
    </a>
  );
}
