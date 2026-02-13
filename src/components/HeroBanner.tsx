import { memo, useState } from 'react';
import type { FC } from 'react';

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  bgImage: string | string[];
  overlay?: boolean;
}

const HeroBanner: FC<HeroBannerProps> = memo(({
  title,
  subtitle,
  ctaText,
  ctaHref,
  bgImage,
  overlay = true,
}) => {
  const images = Array.isArray(bgImage) ? bgImage : [bgImage];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrevImage = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handleNextImage = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsTransitioning(false), 500);
  };

  return (
    <div
      className="relative h-[560px] bg-cover bg-center bg-no-repeat flex items-center overflow-hidden"
      role="banner"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background with transition */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
        style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        aria-hidden="true"
      />

      {overlay && (
        <div className="absolute inset-0 bg-black opacity-30" aria-hidden="true" />
      )}

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          {/* Left Arrow */}
          <button
            onClick={handlePrevImage}
            disabled={isTransitioning}
            className={`absolute left-6 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white transition-all duration-300 hover:scale-110 disabled:opacity-50 ${
              isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="Imagem anterior"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNextImage}
            disabled={isTransitioning}
            className={`absolute right-6 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white transition-all duration-300 hover:scale-110 disabled:opacity-50 ${
              isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="Próxima imagem"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </>
      )}

      <div className="relative container-optimized text-white w-full">
        <div className="max-w-2xl">
          <h1 className="heading-lg mb-4 font-bold tracking-tight">{title}</h1>
          {subtitle && (
            <p className="text-xl mb-6 font-light leading-relaxed">{subtitle}</p>
          )}
          {ctaText && ctaHref && (
            <a
              href={ctaHref}
              className="btn-primary inline-block hover:shadow-lg transition-all transform hover:scale-105"
            >
              {ctaText}
            </a>
          )}
        </div>
      </div>
    </div>
  );
});

HeroBanner.displayName = 'HeroBanner';

export default HeroBanner;
