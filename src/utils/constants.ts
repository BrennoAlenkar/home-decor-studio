// Color Palette
export const COLORS = {
  primary: '#8B6F47',      // Brown
  secondary: '#D4845A',    // Orange
  accent: '#F5F5F5',       // Light Gray
  dark: '#2D2D2D',         // Dark Gray
  white: '#FFFFFF',
} as const;

// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 800,
} as const;

// Transitions
export const TRANSITIONS = {
  colors: `transition-colors duration-${ANIMATION.normal}`,
  transform: `transition-transform duration-${ANIMATION.normal}`,
} as const;

// ========== NOVA CONFIGURAÇÃO ==========

// URLs e Contato
export const CONTACT_CONFIG = {
  WHATSAPP: {
    PHONE_NUMBER: '5585999999999',
    MESSAGE: 'Olá! Gostaria de mais informações sobre os produtos da Paula Karina.',
    ARIA_LABEL: 'Contato via WhatsApp',
    TITLE: 'Clique para falar conosco no WhatsApp',
  },
} as const;

// Configurações de Scroll
export const SCROLL_CONFIG = {
  THRESHOLD: 300,
  BEHAVIOR: 'smooth' as const,
} as const;

// Configurações de Layout
export const LAYOUT_CONFIG = {
  CONTAINER_CLASS: 'container-optimized',
  NAV_Z_INDEX: 40,
  FLOATING_ACTIONS_Z_INDEX: 50,
} as const;

// Números e Limites
export const LIMITS = {
  CART_BADGE_THRESHOLD: 9,
  INTERSECTION_OBSERVER_MARGIN: '50px',
  INTERSECTION_OBSERVER_THRESHOLD: 0.1,
} as const;

// Nomes de Componentes para Debugging
export const COMPONENT_NAMES = {
  NAVBAR: 'Navbar',
  FLOATING_ACTIONS: 'FloatingActions',
  PRODUCT_CARD: 'ProductCard',
  PRODUCT_GRID: 'ProductGrid',
  SECTION: 'Section',
  HERO_BANNER: 'HeroBanner',
} as const;

// Grid Columns
export const GRID_COLS = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
} as const;

// Image Aspect Ratios
export const ASPECT_RATIO = {
  square: '1/1',
  landscape: '16/9',
  portrait: '9/16',
} as const;
