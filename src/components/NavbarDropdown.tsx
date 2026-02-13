/**
 * Navbar Dropdown Desktop
 * Componente responsável apenas pelo dropdown full-width do desktop
 */
import { memo } from 'react';
import type { FC } from 'react';
import type { NavLink } from '../types';

interface NavbarDropdownProps {
  links: NavLink[];
  activeLabel: string | null;
  onClose: () => void;
}

const NavbarDropdown: FC<NavbarDropdownProps> = memo(({
  links,
  activeLabel,
  onClose,
}) => {
  if (!activeLabel) return null;

  const activeLink = links.find((link) => link.label === activeLabel);
  if (!activeLink?.submenu) return null;

  return (
    <div
      className="hidden md:block absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-2xl"
      onMouseLeave={onClose}
    >
      <div className="container-optimized py-12">
        <div className="flex gap-12">
          {/* Left side - Grid of links */}
          <div className="flex-1">
            <div className="grid grid-cols-3 gap-8">
              {activeLink.submenu.map((sublink) => (
                <a
                  key={sublink.href}
                  href={sublink.href}
                  className="group block"
                  onClick={onClose}
                >
                  <div className="px-4 py-3 rounded-lg hover:bg-accent transition-all duration-200 border border-transparent hover:border-secondary hover:shadow-md">
                    <span className="text-dark font-medium group-hover:text-secondary transition-colors text-sm">
                      {sublink.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right side - Featured image */}
          <div className="flex-shrink-0 w-80">
            <div className="relative rounded-lg overflow-hidden shadow-lg h-64 bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center border border-gray-200">
              <img
                src="https://via.placeholder.com/400x300?text=Explorar+Coleção"
                alt="Explorar Coleção"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-4 right-4 bg-secondary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors cursor-pointer">
                Explorar
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

NavbarDropdown.displayName = 'NavbarDropdown';

export default NavbarDropdown;
