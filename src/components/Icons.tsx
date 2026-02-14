/**
 * SVG Icons Reutilizáveis
 * Componentes de ícones para evitar repetição de código
 */

import type { FC, SVGProps } from 'react'

type IconSize = 'sm' | 'md' | 'lg'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: IconSize
}

const sizeMap: Record<IconSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
}

// -------------------------
// Chevron Down
// -------------------------
export const ChevronDownIcon: FC<IconProps> = ({
  className = '',
  size = 'md',
  ...props
}) => (
  <svg
    {...props}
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
)

// -------------------------
// Search
// -------------------------
export const SearchIcon: FC<IconProps> = ({
  className = '',
  size = 'md',
  ...props
}) => (
  <svg
    {...props}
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
)

// -------------------------
// Cart
// -------------------------
export const CartIcon: FC<IconProps> = ({
  className = '',
  size = 'md',
  ...props
}) => (
  <svg
    {...props}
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
)

// -------------------------
// Menu (Hamburger / Close)
// -------------------------
interface MenuIconProps extends IconProps {
  isOpen?: boolean
}

export const MenuIcon: FC<MenuIconProps> = ({
  className = '',
  size = 'md',
  isOpen = false,
  ...props
}) => (
  <svg
    {...props}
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
)

// -------------------------
// Arrow Up
// -------------------------
export const ArrowUpIcon: FC<IconProps> = ({
  className = '',
  size = 'md',
  ...props
}) => (
  <svg
    {...props}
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
)

// -------------------------
// WhatsApp (Padrão oficial, otimizado p/ 24x24)
// -------------------------
// -------------------------
// WhatsApp (idêntico ao SVG original - 40x40 adaptado para sistema)
// -------------------------
export const WhatsAppIcon: FC<IconProps> = ({
  className = '',
  size = 'md',
  ...props
}) => (
  <svg
    {...props}
    className={`${sizeMap[size]} ${className}`}
    viewBox="0 0 40 40"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#f2faff"
      d="M4.221,29.298l-0.104-0.181c-1.608-2.786-2.459-5.969-2.458-9.205
      C1.663,9.76,9.926,1.5,20.078,1.5c4.926,0.002,9.553,1.919,13.03,5.399
      c3.477,3.48,5.392,8.107,5.392,13.028c-0.005,10.153-8.268,18.414-18.42,18.414
      c-3.082-0.002-6.126-0.776-8.811-2.24l-0.174-0.096l-9.385,2.46L4.221,29.298z"
    />

    <path
      fill="#79ba7e"
      d="M19.995,35c-2.504-0.001-4.982-0.632-7.166-1.823l-1.433-0.782
      l-1.579,0.414l-3.241,0.85l0.83-3.03l0.453-1.656L7,27.485
      c-1.309-2.267-2.001-4.858-2-7.492C5.004,11.726,11.732,5.001,19.998,5
      c4.011,0.001,7.779,1.563,10.61,4.397C33.441,12.231,35,15.999,35,20.005
      C34.996,28.273,28.268,35,19.995,35z"
    />
    <path
      fill="#fff"
      d="M28.28,23.688c-0.45-0.224-2.66-1.313-3.071-1.462
      c-0.413-0.151-0.712-0.224-1.012,0.224c-0.3,0.45-1.161,1.462-1.423,1.761
      c-0.262,0.3-0.524,0.337-0.974,0.113c-0.45-0.224-1.899-0.7-3.615-2.231
      c-1.337-1.191-2.239-2.663-2.501-3.113c-0.262-0.45-0.029-0.693,0.197-0.917
      c0.202-0.202,0.45-0.525,0.674-0.787c0.224-0.262,0.3-0.45,0.45-0.75
      c0.151-0.3,0.075-0.563-0.038-0.787c-0.113-0.224-1.012-2.437-1.387-3.336
      c-0.364-0.876-0.736-0.757-1.012-0.771c-0.262-0.014-0.562-0.015-0.861-0.015
      c-0.3,0-0.787,0.113-1.198,0.563c-0.411,0.45-1.573,1.537-1.573,3.749
      s1.611,4.35,1.835,4.649c0.224,0.3,3.169,4.839,7.68,6.786
      c1.072,0.462,1.911,0.739,2.562,0.947c1.076,0.342,2.057,0.294,2.832,0.178
      c0.864-0.129,2.66-1.087,3.034-2.136c0.375-1.049,0.375-1.95,0.262-2.136
      C29.03,24.025,28.731,23.912,28.28,23.688z"
    />
  </svg>
)