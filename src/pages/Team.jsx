import SectionTitle from "../components/ui/SectionTitle";
import TeamCard from "../components/ui/TeamCard";
import FadeIn from "../components/animations/FadeIn";
import { useLanguage } from "../context/useLanguage";

export default function Team() {
  const { translations } = useLanguage();
  const { teamMembers, teamPage } = translations;

  return (
    <>
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="text-accent text-sm font-semibold tracking-wide">
              {teamPage.badge}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              {teamPage.title}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">{teamPage.subtitle}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle={teamPage.sectionSubtitle}
            title={teamPage.sectionTitle}
            description={teamPage.sectionDescription}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
