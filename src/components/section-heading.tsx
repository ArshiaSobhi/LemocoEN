type SectionHeadingProps = {
  label?: string;
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  eyebrow,
}: SectionHeadingProps) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`w-full max-w-3xl space-y-2.5 sm:space-y-3.5 ${alignmentClasses}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold/70">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl leading-snug text-text sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {label && (
        <p className="text-sm text-text-muted sm:text-base leading-relaxed">
          {label}
        </p>
      )}
      {description && (
        <p className="text-sm text-text-muted sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
