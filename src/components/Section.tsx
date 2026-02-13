import { memo } from 'react';
import type { FC, ReactNode } from 'react';

interface SectionProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  maxWidth?: boolean;
  id?: string;
}

const Section: FC<SectionProps> = memo(({
  title,
  subtitle,
  children,
  className = '',
  maxWidth = true,
  id,
}) => {
  return (
    <section
      id={id}
      className={`py-12 sm:py-16 lg:py-20 ${className}`}
    >
      <div className={maxWidth ? 'container-optimized' : 'w-full'}>
        {(title || subtitle) && (
          <div className="text-center mb-12 sm:mb-16">
            {title && (
              <h2 className="heading-lg mb-3 sm:mb-4">{title}</h2>
            )}
            {subtitle && (
              <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
});

Section.displayName = 'Section';

export default Section;
