import type { FC } from 'react';
import { useState } from 'react';
import { Navbar, Footer, FloatingActions } from './components';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import { NAV_LINKS, FOOTER_LINKS, COMPANY_INFO } from './data/mockData';
import { CartProvider } from './context/CartContext';

interface Page {
  type: 'home' | 'category';
  category?: {
    name: string;
    slug: string;
  };
}

const App: FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>({ type: 'home' });

  const handleNavigate = (categoryName: string, categorySlug: string) => {
    setCurrentPage({
      type: 'category',
      category: { name: categoryName, slug: categorySlug },
    });
    window.scrollTo(0, 0);
  };

  const handleLogoClick = () => {
    setCurrentPage({ type: 'home' });
    window.scrollTo(0, 0);
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar
          links={NAV_LINKS}
          onCategoryClick={handleNavigate}
          onLogoClick={handleLogoClick}
        />
        
        {currentPage.type === 'home' ? (
          <Home />
        ) : currentPage.category ? (
          <CategoryPage
            categoryName={currentPage.category.name}
            categorySlug={currentPage.category.slug}
          />
        ) : null}

        <Footer companyName={COMPANY_INFO.name} footerLinks={FOOTER_LINKS} />
        <FloatingActions />
      </div>
    </CartProvider>
  );
};

export default App;
