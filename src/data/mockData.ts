import type { Product, NavLink } from '../types';

/**
 * Featured Products - Para Brindar Collection
 */
export const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Copo Azul Escuro',
    category: 'Copos',
    description: 'Conjunto de copos com vidro azul transparente 8 anos',
    image: 'https://via.placeholder.com/300x300?text=Copo+Azul',
    price: 199.90,
    featured: true,
  },
  {
    id: '2',
    name: 'Copo Listrado',
    category: 'Copos',
    description: 'Conjunto de copos com vidro adornado transparente com listras azuis',
    image: 'https://via.placeholder.com/300x300?text=Copo+Listrado',
    price: 249.90,
    featured: true,
  },
  {
    id: '3',
    name: 'Copo Cristal',
    category: 'Copos',
    description: 'Conjunto de copos de cristal adornado de vidro transparente',
    image: 'https://via.placeholder.com/300x300?text=Copo+Cristal',
    price: 299.90,
    featured: true,
  },
  {
    id: '4',
    name: 'Copo Baguette',
    category: 'Copos',
    description: 'Conjunto de copos com vidro adornado transparente',
    image: 'https://via.placeholder.com/300x300?text=Copo+Baguette',
    price: 179.90,
    featured: true,
  },
];

/**
 * Home Decor Products
 */
export const HOME_DECOR_PRODUCTS: Product[] = [
  {
    id: '5',
    name: 'Cinzeiro com Vidro',
    category: 'Home Decor',
    description: 'Cinzeiro e cinéis com vidro estileta única',
    image: 'https://via.placeholder.com/300x300?text=Cinzeiro',
    price: 89.90,
  },
  {
    id: '6',
    name: 'Cinzeiro Marrom',
    category: 'Home Decor',
    description: 'Cinzeiro e cinéis com vidro estileto única breve',
    image: 'https://via.placeholder.com/300x300?text=Cinzeiro+Marrom',
    price: 79.90,
  },
  {
    id: '7',
    name: 'Jarro Verde',
    category: 'Home Decor',
    description: 'Jarro com vidro transparente com listras verdes',
    image: 'https://via.placeholder.com/300x300?text=Jarro+Verde',
    price: 159.90,
  },
  {
    id: '8',
    name: 'Jarro Azul',
    category: 'Home Decor',
    description: 'Jarro com vidro transparente com listras azuis',
    image: 'https://via.placeholder.com/300x300?text=Jarro+Azul',
    price: 169.90,
  },
];

/**
 * Collection Gallery Images
 */
export const COLLECTION_IMAGES: string[] = [
  'https://via.placeholder.com/400x300?text=Collection+1',
  'https://via.placeholder.com/400x300?text=Collection+2',
  'https://via.placeholder.com/400x300?text=Collection+3',
  'https://via.placeholder.com/400x300?text=Collection+4',
  'https://via.placeholder.com/400x300?text=Collection+5',
  'https://via.placeholder.com/400x300?text=Collection+6',
];

/**
 * Navigation Links - Navbar
 */
export const NAV_LINKS: NavLink[] = [
  { label: 'Garden', href: '#' },
  {
    label: 'Decoração',
    href: '#decoracao',
    submenu: [
      { label: 'Vasos Decorativos', href: '#vasos' },
      { label: 'Figuras e Estatuetas', href: '#figuras' },
      { label: 'Peças Decorativas', href: '#pecas' },
    ],
  },
  {
    label: 'Iluminação',
    href: '#iluminacao',
    submenu: [
      { label: 'Luminárias', href: '#luminarias' },
      { label: 'Arandelas', href: '#arandelas' },
    ],
  },
  { label: 'Móveis', href: '#moveis' },
  { label: 'Mesa Posta', href: '#mesa-posta' },
  { label: 'Cozinha', href: '#cozinha' },
  { label: 'Utilidades', href: '#utilidades' },
  { label: 'Banheiro', href: '#banheiro' },
  { label: 'Sobre a Paula Karina', href: '#sobre' },
];

/**
 * Footer Links
 */
export const FOOTER_LINKS: NavLink[] = [
  { label: 'Sobre Nós', href: '#about' },
  { label: 'Nossa Historia', href: '#historia' },
  { label: 'Missão', href: '#missao' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Políticas', href: '#politicas' },
  { label: 'Privacidade', href: '#privacidade' },
];

/**
 * Company Info
 */
export const COMPANY_INFO = {
  name: 'Paula Karina',
  tagline: 'Decoração de interiores de qualidade com os melhores produtos do mercado.',
  founded: 2020,
} as const;

/**
 * Social Links
 */
export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
] as const;
