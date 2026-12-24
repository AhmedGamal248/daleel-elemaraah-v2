import { Target, Eye, Award, Shield, Leaf } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";

const valueIcons = [Award, Eye, Shield, Target, Leaf];

export default function About() {
  const { translations } = useLanguage();
  const { aboutContent, aboutPage, imageAlt } = translations;

  return (
    <>
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-wide">
              {aboutPage.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              {aboutPage.title}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">{aboutPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                subtitle={aboutPage.storySubtitle}
                title={aboutPage.storyTitle}
                align="start"
              />
              <FadeIn delay={0.1}>
                <p className="text-text/70 text-lg leading-relaxed">
                  {aboutContent.story}
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=900&q=80"
                  alt={imageAlt.engineeringOffice}
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn>
              <div className="h-full p-8 md:p-10 rounded-2xl bg-primary text-white">
                <Eye className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">{aboutPage.visionTitle}</h3>
                <p className="text-white/80 leading-relaxed">{aboutContent.vision}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="h-full p-8 md:p-10 rounded-2xl bg-secondary text-white">
                <Target className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">{aboutPage.missionTitle}</h3>
                <p className="text-white/80 leading-relaxed">{aboutContent.mission}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={aboutPage.valuesSubtitle}
            title={aboutPage.valuesTitle}
            description={aboutPage.valuesDescription}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {aboutContent.values.map((value, index) => {
              const Icon = valueIcons[index] || Award;
              return (
                <FadeIn key={value.title} delay={index * 0.1}>
                  <div className="h-full p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold text-text mb-2">{value.title}</h3>
                    <p className="text-sm text-text/70 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={aboutPage.timelineSubtitle}
            title={aboutPage.timelineTitle}
            description={aboutPage.timelineDescription}
          />
          <div className="relative">
            <div className="absolute start-4 md:start-1/2 top-0 bottom-0 w-0.5 bg-gray-200 md:-translate-x-1/2" />
            {aboutContent.timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.1}>
                <div
                  className={`relative flex items-center gap-6 mb-10 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute start-4 md:start-1/2 w-3 h-3 rounded-full bg-accent border-4 border-white shadow md:-translate-x-1/2 z-10" />
                  <div className="ms-10 md:ms-0 md:w-1/2 md:px-8">
                    <span
                      className="inline-block px-3 py-1 text-sm font-bold text-primary bg-primary/10 rounded-full mb-2"
                      dir="ltr"
                    >
                      {item.year}
                    </span>
                    <p className="text-text/70 leading-relaxed">{item.event}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
