import FadeIn from "../animations/FadeIn";

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = "center",
  light = false,
}) {
  const alignClass =
    align === "center"
      ? "text-center mx-auto"
      : align === "start"
        ? "text-start me-auto"
        : "text-end ms-auto";

  return (
    <FadeIn className={`max-w-2xl mb-12 ${alignClass}`}>
      {subtitle && (
        <span
          className={`inline-block text-sm font-semibold tracking-wide mb-3 ${
            light ? "text-accent" : "text-secondary"
          }`}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 ${
          light ? "text-white" : "text-text"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-white/80" : "text-text/70"
          }`}
        >
          {description}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 bg-accent rounded-full ${
          align === "center" ? "mx-auto" : align === "end" ? "ms-auto" : ""
        }`}
      />
    </FadeIn>
  );
}
