/**
 * SVG Icons Reutilizáveis
 * Componentes de ícones para evitar repetição de código
 */
import type { FC } from 'react';

interface IconProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
} as const;

export const ChevronDownIcon: FC<IconProps> = ({ className = '', size = 'md' }) => (
  <svg
    className={`${sizeMap[size]} transition-transform duration-300 ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 14l-7 7m0 0l-7-7m7 7V3"
    />
  </svg>
);

export const SearchIcon: FC<IconProps> = ({ className = '', size = 'md' }) => (
  <svg
    className={`${sizeMap[size]} ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

export const CartIcon: FC<IconProps> = ({ className = '', size = 'md' }) => (
  <svg
    className={`${sizeMap[size]} ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
    />
  </svg>
);

export const MenuIcon: FC<IconProps & { isOpen?: boolean }> = ({ 
  className = '', 
  size = 'md',
  isOpen = false,
}) => (
  <svg
    className={`${sizeMap[size]} ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d={
        isOpen
          ? 'M6 18L18 6M6 6l12 12'
          : 'M4 6h16M4 12h16M4 18h16'
      }
    />
  </svg>
);

export const ArrowUpIcon: FC<IconProps> = ({ className = '', size = 'md' }) => (
  <svg
    className={`${sizeMap[size]} ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.5}
      d="M12 19V5m-7 7l7-7 7 7"
    />
  </svg>
);

export const WhatsAppIcon: FC<IconProps> = ({ className = '', size = 'md' }) => (
  <svg
    className={`${sizeMap[size]} ${className}`}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.975 1.25l-.358.214-3.71-.973.992 3.605-.235.374a9.86 9.86 0 .378 4.814c.726 4.013 4.404 6.981 8.429 6.981.855 0 1.708-.1 2.528-.307l.364.082 3.51.966-.996-3.636.235-.374a9.864 9.864 0 .378-4.814c-.726-4.013-4.404-6.981-8.429-6.981m8.477-1.423c2.511 0 4.556 2.044 4.556 4.556s-2.045 4.557-4.556 4.557c-2.51 0-4.556-2.045-4.556-4.557s2.045-4.556 4.556-4.556M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0" />
  </svg>
);
