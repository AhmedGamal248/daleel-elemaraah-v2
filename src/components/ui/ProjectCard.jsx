import { Link } from "react-router-dom";
import { MapPin, Calendar } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import { useLanguage } from "../../context/useLanguage";

export default function ProjectCard({ project, index = 0 }) {
  const { translations } = useLanguage();
  const { categoryLabels } = translations;
  const categoryLabel = categoryLabels[project.category] || project.category;

  return (
    <FadeIn delay={index * 0.1}>
      <Link
        to={`/projects/${project.id}`}
        className="group block h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
      >
        <div className="aspect-[4/3] overflow-hidden relative">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-4 start-4 px-3 py-1 text-xs font-semibold bg-accent text-text rounded-full">
            {categoryLabel}
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-text/70 text-sm leading-relaxed mb-4 line-clamp-2">
            {project.shortDescription}
          </p>
          <div className="flex items-center gap-4 text-xs text-text/50">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </span>
            <span className="flex items-center gap-1" dir="ltr">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}
