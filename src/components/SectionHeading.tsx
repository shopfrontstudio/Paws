import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-clay-100 px-4 py-1.5 text-sm font-semibold tracking-wide text-clay-600">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-semibold text-ink-800 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-ink-600/80">{description}</p>
      )}
    </Reveal>
  );
}
