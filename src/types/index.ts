export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  price?: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface ImageGallery {
  id: string;
  title: string;
  description: string;
  images: string[];
  featured: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  submenu?: NavLink[];
}
