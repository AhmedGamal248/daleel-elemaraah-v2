import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, Tag } from "lucide-react";
import FadeIn from "../components/animations/FadeIn";
import Button from "../components/ui/Button";
import { useLanguage } from "../context/useLanguage";

export default function ProjectDetails() {
  const { id } = useParams();
  const { translations, language } = useLanguage();
  const { projects, categoryLabels, projectDetailsPage, ui, imageAlt } = translations;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const categoryLabel = categoryLabels[project.category] || project.category;

  return (
    <>
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <FadeIn>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-4 transition-colors"
            >
              <ArrowRight className={`w-4 h-4 ${language === "en" ? "rotate-180" : ""}`} />
              {ui.backToProjects}
            </Link>
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent text-text rounded-full mb-3">
              {categoryLabel}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {project.location}
              </span>
              <span className="flex items-center gap-1" dir="ltr">
                <Calendar className="w-4 h-4" />
                {project.year}
              </span>
              <span className="flex items-center gap-1">
                <Tag className="w-4 h-4" />
                {categoryLabel}
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="text-2xl font-bold text-text mb-4">
                  {projectDetailsPage.overview}
                </h2>
                <p className="text-text/70 text-lg leading-relaxed mb-10">
                  {project.description}
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h2 className="text-2xl font-bold text-text mb-4">
                  {projectDetailsPage.scope}
                </h2>
                <ul className="space-y-3 mb-10">
                  {project.scopeOfWork.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-text/70">
                      <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h2 className="text-2xl font-bold text-text mb-6">
                  {projectDetailsPage.gallery}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.gallery.map((image, index) => (
                    <div
                      key={image}
                      className="rounded-xl overflow-hidden aspect-[4/3] shadow-sm"
                    >
                      <img
                        src={image}
                        alt={imageAlt.projectImage(project.title, index)}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div>
              <FadeIn delay={0.15}>
                <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
                  <h3 className="text-lg font-bold text-text mb-4">
                    {projectDetailsPage.technologies}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-sm font-medium bg-primary/5 text-primary rounded-lg"
                        dir="ltr"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-4 pt-6 border-t border-gray-100">
                    <div>
                      <span className="text-xs font-semibold tracking-wide text-text/50">
                        {projectDetailsPage.location}
                      </span>
                      <p className="text-text font-medium">{project.location}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold tracking-wide text-text/50">
                        {projectDetailsPage.year}
                      </span>
                      <p className="text-text font-medium" dir="ltr">
                        {project.year}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold tracking-wide text-text/50">
                        {projectDetailsPage.category}
                      </span>
                      <p className="text-text font-medium">{categoryLabel}</p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Button to="/contact" variant="primary" className="w-full">
                      {ui.startSimilarProject}
                    </Button>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
