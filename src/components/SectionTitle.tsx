type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mb-12">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-purple-400">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl leading-7 text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}