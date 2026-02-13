import { memo, useState, useCallback, useMemo } from 'react';
import type { FC } from 'react';
import { FEATURED_PRODUCTS, HOME_DECOR_PRODUCTS } from '../data/mockData';
import type { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: FC<SearchModalProps> = memo(({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const allProducts = useMemo(
    () => [...FEATURED_PRODUCTS, ...HOME_DECOR_PRODUCTS],
    []
  );

  const suggestions = useMemo(() => allProducts.slice(0, 5), [allProducts]);

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return suggestions;

    const term = searchTerm.toLowerCase();
    return allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
    );
  }, [searchTerm, allProducts, suggestions]);

  const handleProductClick = useCallback((product: Product) => {
    console.log('Clicou em:', product.name);
    setSearchTerm('');
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Modal - Right side */}
      <div
        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Busca de produtos"
      >
        {/* Header com Close Button */}
        <div className="sticky top-0 p-6 border-b border-gray-200 bg-white flex items-center justify-between gap-4">
          <span className="text-sm text-gray-600 font-medium">Pesquisa</span>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Fechar pesquisa"
            type="button"
          >
            <svg
              className="w-5 h-5 text-dark"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Search Input */}
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <input
              type="text"
              placeholder="O que você está buscando?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-dark placeholder-gray-400"
              autoFocus
            />
            <svg
              className="absolute right-3 top-3.5 w-5 h-5 text-gray-400"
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
          </div>
        </div>

        {/* Suggestions/Results */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-dark mb-6">
            Sugestões da Paula Karina para você
          </h3>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-sm">Nenhum produto encontrado</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-accent transition-colors flex items-start gap-3"
                  type="button"
                >
                  {/* Number */}
                  <span className="text-lg font-semibold text-dark mt-1 flex-shrink-0 w-6">
                    {index + 1}
                  </span>

                  {/* Product Info */}
                  <div className="flex-1">
                    <p className="font-medium text-dark text-sm">
                      {product.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {product.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
});

SearchModal.displayName = 'SearchModal';

export default SearchModal;
