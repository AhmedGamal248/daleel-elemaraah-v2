import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  HardHat,
  Zap,
  ClipboardList,
  Eye,
  Wrench,
} from "lucide-react";
import FadeIn from "../animations/FadeIn";
import { useLanguage } from "../../context/useLanguage";

const iconMap = {
  Building2,
  HardHat,
  Zap,
  ClipboardList,
  Eye,
};

export default function ServiceCard({ service, index = 0, detailed = false }) {
  const Icon = iconMap[service.icon] || Wrench;
  const { translations, language } = useLanguage();
  const { ui } = translations;

  return (
    <FadeIn delay={index * 0.1}>
      <div className="group h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-secondary/20 transition-all duration-300 overflow-hidden">
        {detailed && (
          <div className="aspect-video overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        <div className="p-6 md:p-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-text mb-2">{service.title}</h3>
              <p className="text-text/70 leading-relaxed">
                {detailed ? service.description : service.shortDescription}
              </p>
            </div>
          </div>

          {detailed && service.features && (
            <div className="mt-6">
              <h4 className="text-sm font-bold text-text mb-3">{ui.featuresTitle}</h4>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-text/80"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!detailed && (
            <Link
              to="/services"
              className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-secondary hover:text-primary transition-colors"
            >
              {ui.learnMore}
              <ArrowLeft className={`w-4 h-4 ${language === "en" ? "rotate-180" : ""}`} />
            </Link>
          )}
        </div>
      </div>
    </FadeIn>
  );
}
