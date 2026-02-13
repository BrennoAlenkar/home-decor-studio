import { memo, useState, useCallback, useMemo } from 'react';
import type { FC } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface ImageGalleryProps {
  title?: string;
  images: string[];
}

const ImageGallery: FC<ImageGalleryProps> = memo(({ title, images }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [ref, isVisible] = useIntersectionObserver();

  const selectedImage = useMemo(
    () => selectedImageIndex !== null ? images[selectedImageIndex] : null,
    [selectedImageIndex, images]
  );

  const handlePrevious = useCallback(() => {
    setSelectedImageIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  }, [images.length]);

  const handleNext = useCallback(() => {
    setSelectedImageIndex((prev) => {
      if (prev === null) return null;
      return prev === images.length - 1 ? 0 : prev + 1;
    });
  }, [images.length]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevious();
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'Escape') setSelectedImageIndex(null);
  }, [handlePrevious, handleNext]);

  const handleImageClick = useCallback((idx: number) => {
    setSelectedImageIndex(idx);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  return (
    <div ref={ref} className="w-full">
      {title && <h2 className="heading-md mb-8 text-center">{title}</h2>}

      {isVisible && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, idx) => (
            <button
              key={idx}
              type="button"
              className="relative overflow-hidden rounded-lg bg-gray-100 cursor-pointer group transition-transform hover:scale-102"
              onClick={() => handleImageClick(idx)}
              aria-label={`Abrir galeria na imagem ${idx + 1}`}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image}
                  alt={`Galeria ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de galeria de imagens"
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Imagem em destaque"
              className="w-full h-full object-contain"
            />

            {/* Counter */}
            <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-sm">
              {(selectedImageIndex ?? 0) + 1} / {images.length}
            </div>

            {/* Navigation buttons */}
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="Imagem anterior"
              type="button"
            >
              <svg
                className="w-6 h-6 text-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="Próxima imagem"
              type="button"
            >
              <svg
                className="w-6 h-6 text-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-3 transition-all focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="Fechar galeria"
              type="button"
            >
              <svg
                className="w-6 h-6 text-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

ImageGallery.displayName = 'ImageGallery';

export default ImageGallery;
