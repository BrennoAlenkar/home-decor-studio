import { useEffect, useRef, useState, useMemo } from 'react';

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  once?: boolean;
}

/**
 * Hook para detectar quando um elemento entra na viewport
 * Útil para lazy loading de imagens e conteúdo
 * 
 * @param options - Configurações do IntersectionObserver
 * @param options.once - Se verdadeiro, observa apenas uma vez (padrão: true)
 * @returns [ref, isVisible] - Ref para o elemento e boolean indicando visibilidade
 */
export const useIntersectionObserver = (
  options?: UseIntersectionObserverOptions
) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { once = true, threshold = 0.1, ...restOptions } = options || {};

  const observerOptions = useMemo(() => ({
    threshold,
    rootMargin: '50px',
    ...restOptions,
  }), [threshold, restOptions]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      observerOptions
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
      observer.disconnect();
    };
  }, [once, observerOptions]);

  return [ref, isVisible] as const;
};
