/**
 * Navbar Icons
 * Componente responsável pelos ícones de ação (busca, carrinho)
 */
import { memo } from 'react';
import type { FC } from 'react';
import { SearchIcon, CartIcon, MenuIcon } from './Icons';

interface NavbarIconsProps {
  totalItems: number;
  mobileMenuOpen: boolean;
  onSearchOpen: () => void;
  onCartOpen: () => void;
  onMenuToggle: () => void;
}

const NavbarIcons: FC<NavbarIconsProps> = memo(({
  totalItems,
  mobileMenuOpen,
  onSearchOpen,
  onCartOpen,
  onMenuToggle,
}) => {
  const badgeText = totalItems > 9 ? '9+' : totalItems;

  return (
    <div className="flex items-center gap-4 flex-shrink-0">
      {/* Search Button */}
      <button
        onClick={onSearchOpen}
        className="p-2 hover:bg-accent rounded-lg transition-colors group"
        aria-label="Abrir busca"
        type="button"
      >
        <SearchIcon className="text-dark group-hover:text-secondary transition-colors" size="md" />
      </button>

      {/* Cart Button */}
      <button
        onClick={onCartOpen}
        className="relative p-2 hover:bg-accent rounded-lg transition-colors group"
        aria-label="Abrir carrinho de compras"
        type="button"
      >
        <CartIcon className="text-dark group-hover:text-secondary transition-colors" size="md" />
        
        {/* Badge */}
        {totalItems > 0 && (
          <span className="absolute top-0 right-0 bg-secondary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {badgeText}
          </span>
        )}
      </button>

      {/* Mobile menu button */}
      <button
        className="md:hidden p-2 hover:bg-accent rounded transition-colors"
        onClick={onMenuToggle}
        aria-label="Abrir menu"
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-menu"
        type="button"
      >
        <MenuIcon className="text-dark" size="md" isOpen={mobileMenuOpen} />
      </button>
    </div>
  );
});

NavbarIcons.displayName = 'NavbarIcons';

export default NavbarIcons;
