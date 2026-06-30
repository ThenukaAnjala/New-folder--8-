type SectionHeadingProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  const color = light ? "text-[var(--light-foreground)]" : "text-[var(--foreground)]";
  const muted = light ? "text-[var(--light-muted)]" : "text-[var(--muted)]";
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${muted}`}>{eyebrow}</p>
      <h2 className={`section-title mt-5 ${color}`}>{title}</h2>
      {description ? (
        <p className={`mt-6 max-w-2xl text-lg leading-8 ${muted}`}>{description}</p>
      ) : null}
    </div>
  );
}
