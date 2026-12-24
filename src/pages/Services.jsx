import SectionTitle from "../components/ui/SectionTitle";
import ServiceCard from "../components/ui/ServiceCard";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";

export default function Services() {
  const { translations } = useLanguage();
  const { services, servicesPage } = translations;

  return (
    <>
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-wide">
              {servicesPage.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              {servicesPage.title}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">{servicesPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={servicesPage.sectionSubtitle}
            title={servicesPage.sectionTitle}
            description={servicesPage.sectionDescription}
          />
          <div className="grid md:grid-cols-2 gap-8">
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
