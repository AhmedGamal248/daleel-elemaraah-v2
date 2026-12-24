import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import Button from "../components/ui/Button";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";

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
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-wide">
              {contactPage.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              {contactPage.title}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">{contactPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <SectionTitle
                subtitle={contactPage.infoSubtitle}
                title={contactPage.infoTitle}
                align="start"
              />
              <FadeIn delay={0.1}>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-text mb-1">{contactPage.address}</p>
                      <p className="text-text/70 text-sm">{companyInfo.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-text mb-1">{contactPage.phone}</p>
                      <a
                        href={`tel:${companyInfo.phone}`}
                        className="text-text/70 text-sm hover:text-primary transition-colors"
                        dir="ltr"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-text mb-1">{contactPage.email}</p>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-text/70 text-sm hover:text-primary transition-colors"
                        dir="ltr"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-text mb-1">{contactPage.hours}</p>
                      <p className="text-text/70 text-sm">
                        {ui.workingDays}: {ui.workingTime}
                      </p>
                    </div>
                  </li>
                </ul>
              </FadeIn>
            </div>

            <FadeIn delay={0.2} className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">
                <h3 className="text-2xl font-bold text-text mb-6">{contactPage.formTitle}</h3>

                {submitted && (
                  <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
                    {ui.formSuccess}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-text mb-1.5">
                        {contactPage.nameLabel} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                        placeholder={contactPage.namePlaceholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text mb-1.5">
                        {contactPage.emailLabel} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                        placeholder={contactPage.emailPlaceholder}
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text mb-1.5">
                      {contactPage.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      placeholder={contactPage.phonePlaceholder}
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text mb-1.5">
                      {contactPage.messageLabel} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                      placeholder={contactPage.messagePlaceholder}
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg">
                    {ui.sendMessage}
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <div className="relative aspect-[21/9] min-h-[300px] bg-gray-100">
                <iframe
                  title={ui.mapTitle}
                  src="https://maps.google.com/maps?q=Madinah+Saudi+Arabia&output=embed"
                  className="absolute inset-0 w-full h-full border-0"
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
