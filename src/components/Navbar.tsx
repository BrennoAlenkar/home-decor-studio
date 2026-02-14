/**
 * Navbar - Componente Principal de Navegação
 * 
 * Refatoração Completa:
 * - Dividido em sub-componentes (Desktop Menu, Mobile Menu, Dropdown, Icons)
 * - Reduzido de 308 para ~100 linhas
 * - Melhor gerenciamento de estado
 * - Performance otimizada com componentes memoizados
 * - Lógica centralizada e clara
 */
import { memo, useState, useCallback } from 'react';
import type { FC } from 'react';
import type { NavLink } from '../types';
import { useCart } from '../hooks/useCart';
import CartDrawer from './CartDrawer';
import SearchModal from './SearchModal';
import NavbarDesktopMenu from './NavbarDesktopMenu';
import NavbarMobileMenu from './NavbarMobileMenu';
import NavbarDropdown from './NavbarDropdown';
import NavbarIcons from './NavbarIcons';

const logoImage = new URL('../assets/logo.svg', import.meta.url).href;

interface NavbarProps {
  links: NavLink[];
  onCategoryClick?: (categoryName: string, categorySlug: string) => void;
  onLogoClick?: () => void;
}

/**
 * Navbar Principal
 * Gerencia a navegação, menus e ícones de ação
 */
const Navbar: FC<NavbarProps> = memo(({
  links,
  onCategoryClick,
  onLogoClick,
}) => {
  // Estados de UI
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  // Estados de Modais
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Hook do carrinho
  const { totalItems } = useCart();

  // ========== HANDLERS ==========

  const handleMenuToggle = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const handleLinkClick = useCallback(() => {
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  }, []);

  const handleMobileDropdownToggle = useCallback((label: string) => {
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  }, []);

  const handleSearchOpen = useCallback(() => setSearchOpen(true), []);
  const handleSearchClose = useCallback(() => setSearchOpen(false), []);
  const handleCartOpen = useCallback(() => setCartOpen(true), []);
  const handleCartClose = useCallback(() => setCartOpen(false), []);
  const handleDropdownEnter = useCallback((label: string) => setActiveDropdown(label), []);
  const handleDropdownLeave = useCallback(() => setActiveDropdown(null), []);

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="w-full flex items-center gap-6 py-4 px-8">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0 bg-none border-none cursor-pointer"
          >
            <img
              src={logoImage}
              alt="Paula Karina Decor"
              className="h-12 w-auto brightness-0"
              style={{ filter: 'brightness(0) saturate(100%) sepia(100%) hue-rotate(12deg)' }}
            />
          </button>

          {/* Desktop Menu */}
          <NavbarDesktopMenu
            links={links}
            onDropdownEnter={handleDropdownEnter}
            onDropdownLeave={handleDropdownLeave}
            onCategoryClick={onCategoryClick}
          />

          {/* Icons & Menu Button */}
          <NavbarIcons
            totalItems={totalItems}
            mobileMenuOpen={mobileMenuOpen}
            onSearchOpen={handleSearchOpen}
            onCartOpen={handleCartOpen}
            onMenuToggle={handleMenuToggle}
          />

          {/* Mobile Menu */}
          <NavbarMobileMenu
            links={links}
            openDropdown={openMobileDropdown}
            isOpen={mobileMenuOpen}
            onDropdownToggle={handleMobileDropdownToggle}
            onLinkClick={handleLinkClick}
            onCategoryClick={onCategoryClick}
          />

          {/* Desktop Dropdown */}
          <NavbarDropdown
            links={links}
            activeLabel={activeDropdown}
            onClose={handleDropdownLeave}
          />
        </div>
      </nav>

      {/* Modals */}
      <SearchModal isOpen={searchOpen} onClose={handleSearchClose} />
      <CartDrawer isOpen={cartOpen} onClose={handleCartClose} />
    </>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
