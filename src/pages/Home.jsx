import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import SectionTitle from "../components/ui/SectionTitle";
import ServiceCard from "../components/ui/ServiceCard";
import ProjectCard from "../components/ui/ProjectCard";
import StatsSection from "../components/ui/StatsSection";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";

export default function Home() {
  const { translations, language } = useLanguage();
  const { companyInfo, stats, services, homeContent, ui, imageAlt } = translations;
  const featuredProjects = translations.projects.filter((project) => project.featured).slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80)",
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary/80" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-accent bg-accent/10 rounded-full border border-accent/20">
              {homeContent.heroBadge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {companyInfo.tagline}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
              {companyInfo.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/projects" variant="accent" size="lg">
                {ui.viewProjects}
                <ArrowLeft className={`w-5 h-5 ${language === "en" ? "rotate-180" : ""}`} />
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                {ui.contactUs}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <StatsSection stats={stats} light />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80"
                  alt={imageAlt.engineeringTeam}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
                  <p className="text-white font-semibold">{homeContent.trustedSince}</p>
                </div>
              </div>
            </FadeIn>

            <div>
              <SectionTitle
                subtitle={homeContent.aboutSubtitle}
                title={homeContent.aboutTitle}
                align="start"
              />
              <FadeIn delay={0.2}>
                <p className="text-text/70 text-lg leading-relaxed mb-6">
                  {homeContent.aboutPreview}
                </p>
                <Button to="/about" variant="primary">
                  {homeContent.aboutCta}
                  <ArrowLeft className={`w-4 h-4 ${language === "en" ? "rotate-180" : ""}`} />
                </Button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={homeContent.servicesSubtitle}
            title={homeContent.servicesTitle}
            description={homeContent.servicesDescription}
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <FadeIn className="text-center mt-12">
            <Button to="/services" variant="secondary">
              {ui.viewAllServices}
              <ArrowLeft className={`w-4 h-4 ${language === "en" ? "rotate-180" : ""}`} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={homeContent.projectsSubtitle}
            title={homeContent.projectsTitle}
            description={homeContent.projectsDescription}
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
          <FadeIn className="text-center mt-12">
            <Button to="/projects" variant="primary">
              {ui.viewAllProjects}
              <ArrowLeft className={`w-4 h-4 ${language === "en" ? "rotate-180" : ""}`} />
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 end-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-0 start-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            subtitle={homeContent.ctaSubtitle}
            title={homeContent.ctaTitle}
            description={homeContent.ctaDescription}
            light
          />
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/contact" variant="accent" size="lg">
                {ui.contactToday}
              </Button>
              <Button
                to="/projects"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                {ui.browseWork}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
