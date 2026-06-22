import FadeIn from "../animations/FadeIn";

export default function StatsSection({ stats, light = false }) {
  return (
    <section
      className={`py-16 md:py-20 ${
        light ? "bg-primary text-white" : "bg-white border-y border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1} className="text-center">
              <div
                className={`text-4xl md:text-5xl font-bold mb-2 ${
                  light ? "text-accent" : "text-primary"
                }`}
              >
                {stat.value}
              </div>
              <div
                className={`text-sm md:text-base font-medium ${
                  light ? "text-white/80" : "text-text/70"
                }`}
              >
                {stat.label}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
