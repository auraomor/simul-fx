interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  as = 'h2',
}: SectionHeadingProps) {
  const HeadingTag = as;
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {kicker && (
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#52C8F5] mb-3">
          {kicker}
        </p>
      )}
      <HeadingTag
        className="font-display font-bold tracking-tight text-[#EAF4FF] leading-[1.12] [text-wrap:balance]"
        style={{
          fontSize:
            as === 'h1'
              ? 'clamp(2.125rem, 4vw, 3.25rem)'
              : 'clamp(1.75rem, 3vw, 2.5rem)',
        }}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#91A3BA]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
