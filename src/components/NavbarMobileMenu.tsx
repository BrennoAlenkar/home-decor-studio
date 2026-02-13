/**
 * Navbar Mobile Menu
 * Componente responsável apenas pelo menu mobile
 */
import { memo } from 'react';
import type { FC } from 'react';
import type { NavLink } from '../types';
import { ChevronDownIcon } from './Icons';

interface NavbarMobileMenuProps {
  links: NavLink[];
  openDropdown: string | null;
  isOpen: boolean;
  onDropdownToggle: (label: string) => void;
  onLinkClick: () => void;
  onCategoryClick?: (categoryName: string, categorySlug: string) => void;
}

const NavbarMobileMenu: FC<NavbarMobileMenuProps> = memo(({
  links,
  openDropdown,
  isOpen,
  onDropdownToggle,
  onLinkClick,
  onCategoryClick,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-menu"
      className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 md:hidden shadow-lg max-h-96 overflow-y-auto"
    >
      <ul className="flex flex-col">
        {links.map((link) => (
          <li key={link.href} className="border-b border-gray-100 last:border-b-0">
            <button
              onClick={() => {
                if (link.submenu) {
                  onDropdownToggle(link.label);
                } else {
                  onCategoryClick?.(link.label, link.href);
                  onLinkClick();
                }
              }}
              className="w-full text-left px-4 py-3 text-dark hover:bg-accent transition-colors font-medium text-sm flex justify-between items-center"
              type="button"
            >
              <span>{link.label}</span>
              {link.submenu && (
                <ChevronDownIcon 
                  size="sm" 
                  className={openDropdown === link.label ? 'rotate-180' : ''}
                />
              )}
            </button>

            {/* Mobile Dropdown */}
            {link.submenu && openDropdown === link.label && (
              <ul className="bg-accent">
                {link.submenu.map((sublink) => (
                  <li key={sublink.href} className="border-b border-gray-200 last:border-b-0">
                    <a
                      href={sublink.href}
                      onClick={onLinkClick}
                      className="block px-8 py-2 text-dark hover:text-secondary transition-colors text-sm"
                    >
                      {sublink.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
});

NavbarMobileMenu.displayName = 'NavbarMobileMenu';

export default NavbarMobileMenu;
