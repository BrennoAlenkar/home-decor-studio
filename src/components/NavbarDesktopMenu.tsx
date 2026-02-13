/**
 * Navbar Desktop Menu
 * Componente responsável apenas pelo menu desktop
 */
import { memo } from 'react';
import type { FC } from 'react';
import type { NavLink } from '../types';

interface NavbarDesktopMenuProps {
  links: NavLink[];
  onDropdownEnter: (label: string) => void;
  onDropdownLeave: () => void;
  onCategoryClick?: (categoryName: string, categorySlug: string) => void;
}

const NavbarDesktopMenu: FC<NavbarDesktopMenuProps> = memo(({
  links,
  onDropdownEnter,
  onDropdownLeave,
  onCategoryClick,
}) => (
  <ul className="hidden md:flex gap-6 flex-1">
    {links.map((link) => (
      <li
        key={link.href}
        onMouseEnter={() => link.submenu && onDropdownEnter(link.label)}
        onMouseLeave={onDropdownLeave}
        className="relative"
      >
        <button
          onClick={() => onCategoryClick?.(link.label, link.href)}
          className="text-gray-600 font-normal text-sm py-2 bg-none border-none cursor-pointer relative group hover:text-dark transition-colors duration-200"
        >
          {link.label}
          {/* Animated underline from left to right */}
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
        </button>
      </li>
    ))}
  </ul>
));

NavbarDesktopMenu.displayName = 'NavbarDesktopMenu';

export default NavbarDesktopMenu;
