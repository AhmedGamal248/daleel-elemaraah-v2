import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./Contact.module.css";

export default function Contact() {
  const { translations } = useLanguage();
  const { companyInfo, contactPage, ui } = translations;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.badge}>
              {contactPage.badge}
            </span>
            <h1 className={styles.heroTitle}>
              {contactPage.title}
            </h1>
            <p className={styles.heroDescription}>{contactPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <SectionTitle
                subtitle={contactPage.infoSubtitle}
                title={contactPage.infoTitle}
                align="start"
              />
              <FadeIn delay={0.1}>
                <ul className={styles.infoList}>
                  <li className={styles.infoItem}>
                    <div className={styles.infoIconWrap}>
                      <MapPin className={styles.infoIcon} />
                    </div>
                    <div className={styles.infoText}>
                      <p className={styles.infoLabel}>{contactPage.address}</p>
                      <p className={styles.infoValue}>{companyInfo.address}</p>
                    </div>
                  </li>
                  <li className={styles.infoItem}>
                    <div className={styles.infoIconWrap}>
                      <Phone className={styles.infoIcon} />
                    </div>
                    <div className={styles.infoText}>
                      <p className={styles.infoLabel}>{contactPage.phone}</p>
                      <a
                        href={`tel:${companyInfo.phone}`}
                        className={styles.infoLink}
                        dir="ltr"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </li>
                  <li className={styles.infoItem}>
                    <div className={styles.infoIconWrap}>
                      <Mail className={styles.infoIcon} />
                    </div>
                    <div className={styles.infoText}>
                      <p className={styles.infoLabel}>{contactPage.email}</p>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className={styles.infoLink}
                        dir="ltr"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </li>
                  <li className={styles.infoItem}>
                    <div className={styles.infoIconWrap}>
                      <Clock className={styles.infoIcon} />
                    </div>
                    <div className={styles.infoText}>
                      <p className={styles.infoLabel}>{contactPage.hours}</p>
                      <p className={styles.infoValue}>
                        {ui.workingDays}: {ui.workingTime}
                      </p>
                    </div>
                  </li>
                </ul>
              </FadeIn>
            </div>

            <FadeIn delay={0.2} className={styles.formColumn}>
              <div className={styles.formCard}>
                <h3 className={styles.formTitle}>{contactPage.formTitle}</h3>

                {submitted && (
                  <div className={styles.successMessage}>
                    {ui.formSuccess}
                  </div>
                )}

                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formRow}>
                    <div>
                      <label htmlFor="name" className={styles.fieldLabel}>
                        {contactPage.nameLabel} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder={contactPage.namePlaceholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={styles.fieldLabel}>
                        {contactPage.emailLabel} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder={contactPage.emailPlaceholder}
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className={styles.fieldLabel}>
                      {contactPage.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={styles.input}
                      placeholder={contactPage.phonePlaceholder}
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className={styles.fieldLabel}>
                      {contactPage.messageLabel} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`${styles.input} ${styles.textarea}`}
                      placeholder={contactPage.messagePlaceholder}
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg">
                    {ui.sendMessage}
                    <Send className={styles.sendIcon} />
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.container}>
          <FadeIn>
            <div className={styles.mapFrame}>
              <div className={styles.mapAspect}>
                <iframe
                  title={ui.mapTitle}
                  src="https://maps.google.com/maps?q=Madinah+Saudi+Arabia&output=embed"
                  className={styles.map}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
