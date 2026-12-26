import { useEffect, useMemo, useRef, useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";
import styles from "./Contact.module.css";

export default function Contact() {
  const { translations } = useLanguage();
  const { companyInfo, contactPage, ui } = translations;
  const navigate = useNavigate();
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const successDialogRef = useRef(null);
  const schema = useMemo(
    () =>
      yup.object({
        name: yup
          .string()
          .trim()
          .required(contactPage.nameRequired)
          .min(2, contactPage.nameMin)
          .max(100, contactPage.nameMax),
        email: yup
          .string()
          .trim()
          .required(contactPage.emailRequired)
          .email(contactPage.emailInvalid)
          .max(254, contactPage.emailMax),
        phone: yup
          .string()
          .trim()
          .notRequired()
          .matches(/^\+?[\d\s().-]+$/, {
            message: contactPage.phoneInvalid,
            excludeEmptyString: true,
          })
          .test(
            "phone-digit-count",
            contactPage.phoneDigits,
            (value) => {
              if (!value) return true;
              const digitCount = value.replace(/\D/g, "").length;
              return digitCount >= 7 && digitCount <= 15;
            },
          ),
        message: yup
          .string()
          .trim()
          .required(contactPage.messageRequired)
          .min(10, contactPage.messageMin)
          .max(5000, contactPage.messageMax),
      }),
    [contactPage],
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  useEffect(() => {
    const dialog = successDialogRef.current;
    if (submissionStatus?.type === "success" && dialog && !dialog.open) {
      dialog.showModal();
      const timeoutId = window.setTimeout(() => navigate("/"), 4000);
      return () => window.clearTimeout(timeoutId);
    }
  }, [submissionStatus, navigate]);

  const handleSuccessDialogClose = () => {
    setSubmissionStatus(null);
    navigate("/");
  };

  const handleFormSubmit = async (values) => {
    setSubmissionStatus(null);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setSubmissionStatus({
        type: "error",
        message: contactPage.missingConfiguration,
      });
      return;
    }

    let response;
    try {
      response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: contactPage.emailSubject,
          from_name: companyInfo.name,
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          message: values.message.trim(),
        }),
      });
    } catch {
      setSubmissionStatus({
        type: "error",
        message: contactPage.networkError,
      });
      return;
    }

    let result;
    try {
      result = await response.json();
    } catch {
      setSubmissionStatus({
        type: "error",
        message: contactPage.sendFailed,
      });
      return;
    }

    if (!response.ok || !result.success) {
      setSubmissionStatus({
        type: "error",
        message: contactPage.sendFailed,
      });
      return;
    }

    reset();
    setSubmissionStatus({ type: "success", message: ui.formSuccess });
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.badge}>{contactPage.badge}</span>
            <h1 className={styles.heroTitle}>{contactPage.title}</h1>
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

                {submissionStatus?.type === "error" && (
                  <div
                    className={styles.errorMessage}
                    role="alert"
                    aria-live="polite"
                  >
                    {submissionStatus.message}
                  </div>
                )}

                <form
                  onSubmit={handleSubmit(handleFormSubmit)}
                  className={styles.form}
                  noValidate
                  aria-busy={isSubmitting}
                >
                  <div className={styles.formRow}>
                    <div>
                      <label htmlFor="name" className={styles.fieldLabel}>
                        {contactPage.nameLabel} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        autoComplete="name"
                        maxLength={100}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`${styles.input} ${errors.name ? styles.invalidInput : ""}`}
                        placeholder={contactPage.namePlaceholder}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p id="name-error" className={styles.fieldError}>
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className={styles.fieldLabel}>
                        {contactPage.emailLabel} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        autoComplete="email"
                        maxLength={254}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`${styles.input} ${errors.email ? styles.invalidInput : ""}`}
                        placeholder={contactPage.emailPlaceholder}
                        dir="ltr"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p id="email-error" className={styles.fieldError}>
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className={styles.fieldLabel}>
                      {contactPage.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      autoComplete="tel"
                      maxLength={30}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className={`${styles.input} ${errors.phone ? styles.invalidInput : ""}`}
                      placeholder={contactPage.phonePlaceholder}
                      dir="ltr"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p id="phone-error" className={styles.fieldError}>
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className={styles.fieldLabel}>
                      {contactPage.messageLabel} *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      maxLength={5000}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${styles.input} ${styles.textarea} ${errors.message ? styles.invalidInput : ""}`}
                      placeholder={contactPage.messagePlaceholder}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p id="message-error" className={styles.fieldError}>
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? contactPage.sending : ui.sendMessage}
                    <Send className={styles.sendIcon} />
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <dialog
        ref={successDialogRef}
        className={styles.successDialog}
        onCancel={(event) => {
          event.preventDefault();
          successDialogRef.current?.close();
        }}
        onClose={handleSuccessDialogClose}
        aria-labelledby="contact-success-title"
        aria-describedby="contact-success-message"
      >
        <button
          type="button"
          className={styles.successCloseButton}
          aria-label={contactPage.closeSuccess}
          onClick={() => successDialogRef.current?.close()}
        >
          <X aria-hidden="true" />
        </button>
        <svg
          className={styles.successIcon}
          viewBox="0 0 64 64"
          role="img"
          aria-label={contactPage.successTitle}
        >
          <circle
            className={styles.successCircle}
            cx="32"
            cy="32"
            r="29"
          />
          <path
            className={styles.successCheckmark}
            d="m18 33 9 9 19-20"
          />
        </svg>
        <h2 id="contact-success-title" className={styles.successTitle}>
          {contactPage.successTitle}
        </h2>
        <p id="contact-success-message" className={styles.successText}>
          {ui.formSuccess}
        </p>
      </dialog>

      <section className={styles.mapSection}>
        <div className={styles.container}>
          <FadeIn>
            <div className={styles.mapFrame}>
              <div className={styles.mapAspect}>
                <iframe
                  title={ui.mapTitle}
                  src={`https://maps.google.com/maps?q=${companyInfo.latitude},${companyInfo.longitude}&output=embed`}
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
