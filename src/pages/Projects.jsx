import { useState } from "react";
import SectionTitle from "../components/ui/SectionTitle";
import ProjectCard from "../components/ui/ProjectCard";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { translations } = useLanguage();
  const { projects, projectCategories, projectsPage, ui } = translations;

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-wide">
              {projectsPage.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              {projectsPage.title}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">{projectsPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={projectsPage.sectionSubtitle}
            title={projectsPage.sectionTitle}
            description={projectsPage.sectionDescription}
          />

          <FadeIn className="flex flex-wrap justify-center gap-3 mb-12">
            {projectCategories.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === key
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-white text-text/70 border border-gray-200 hover:border-primary/30 hover:text-primary"
                }`}
              >
                {label}
              </button>
            ))}
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="text-center text-text/50 py-12">{ui.noProjectsFound}</p>
          )}
        </div>
      </section>
    </>
  );
}
