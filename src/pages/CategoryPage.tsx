import { useState, useMemo } from 'react';
import type { FC } from 'react';
import { HOME_DECOR_PRODUCTS, FEATURED_PRODUCTS, NAV_LINKS } from '../data/mockData';
import { ProductGrid } from '../components';

interface CategoryPageProps {
  categoryName: string;
  categorySlug: string;
}

const CategoryPage: FC<CategoryPageProps> = ({
  categoryName,
  categorySlug,
}) => {
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');
  const [selectedFilters, setSelectedFilters] = useState<{
    colors: string[];
    materials: string[];
  }>({
    colors: [],
    materials: [],
  });

  // Get all products
  const allProducts = useMemo(() => {
    return [...FEATURED_PRODUCTS, ...HOME_DECOR_PRODUCTS];
  }, []);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    let filtered = allProducts.filter(
      (product) =>
        product.category.toLowerCase() === categoryName.toLowerCase() ||
        categorySlug === 'all'
    );

    // Apply color filter
    if (selectedFilters.colors.length > 0) {
      filtered = filtered.filter((product) =>
        selectedFilters.colors.some((color) =>
          product.name.toLowerCase().includes(color.toLowerCase())
        )
      );
    }

    // Apply material filter
    if (selectedFilters.materials.length > 0) {
      filtered = filtered.filter((product) =>
        selectedFilters.materials.some((material) =>
          product.description.toLowerCase().includes(material.toLowerCase())
        )
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        return [...filtered].sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'price-desc':
        return [...filtered].sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'relevance':
      default:
        return filtered;
    }
  }, [allProducts, categoryName, categorySlug, selectedFilters, sortBy]);

  const handleColorToggle = (color: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const handleMaterialToggle = (material: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter((m) => m !== material)
        : [...prev.materials, material],
    }));
  };

  const colors = ['Azul', 'Vermelho', 'Verde', 'Branco', 'Preto'];
  const materials = ['Vidro', 'Cerâmica', 'Bambu', 'Madeira', 'Inox'];

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 px-4 md:px-6">
        <div className="container-optimized">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="#" className="text-secondary hover:text-primary transition-colors">
              Lojabit
            </a>
            <span className="text-gray-400">&gt;</span>
            <a href="#" className="text-secondary hover:text-primary transition-colors">
              Produtos
            </a>
            <span className="text-gray-400">&gt;</span>
            <span className="text-dark font-medium underline">{categoryName}</span>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="py-12 px-4 md:px-6 border-b border-gray-200">
        <div className="container-optimized">
          <h1 className="text-4xl font-bold text-primary text-center mb-4">
            {categoryName}
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            Conheça nossa seleção completa de {categoryName.toLowerCase()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="py-8 px-4 md:px-6">
        <div className="container-optimized flex gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:w-48 lg:flex lg:flex-col gap-8 flex-shrink-0">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Filtros</h3>
              <div className="border-b pb-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-dark mb-3 text-sm">Categoria</h4>
                  <div className="space-y-2">
                    {NAV_LINKS.slice(0, 3).map((link) => (
                      <label key={link.href} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 border-gray-300 rounded"
                          defaultChecked={link.label === categoryName}
                        />
                        <span className="text-sm text-dark">{link.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Color Filter */}
            <div className="border-b pb-4">
              <h4 className="font-semibold text-dark mb-3 text-sm cursor-pointer">Cor</h4>
              <div className="space-y-2">
                {colors.map((color) => (
                  <label key={color} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedFilters.colors.includes(color)}
                      onChange={() => handleColorToggle(color)}
                      className="w-4 h-4 border-gray-300 rounded"
                    />
                    <span className="text-sm text-dark">{color}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Material Filter */}
            <div className="border-b pb-4">
              <h4 className="font-semibold text-dark mb-3 text-sm cursor-pointer">Material</h4>
              <div className="space-y-2">
                {materials.map((material) => (
                  <label key={material} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedFilters.materials.includes(material)}
                      onChange={() => handleMaterialToggle(material)}
                      className="w-4 h-4 border-gray-300 rounded"
                    />
                    <span className="text-sm text-dark">{material}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="font-semibold text-dark mb-3 text-sm cursor-pointer">Preço</h4>
              <input
                type="range"
                min="0"
                max="1000"
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>R$ 0</span>
                <span>R$ 1000+</span>
              </div>
            </div>
          </aside>

          {/* Products Section */}
          <div className="flex-1">
            {/* Header com Sort */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-gray-600">
                Mostrando 1-{Math.min(12, filteredProducts.length)} de{' '}
                <span className="font-semibold">{filteredProducts.length} resultados</span>
              </p>

              <div className="flex items-center gap-3">
                <label htmlFor="sort" className="text-sm text-dark font-medium">
                  Ordenar por
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                >
                  <option value="relevance">Relevância</option>
                  <option value="price-asc">Menor Preço</option>
                  <option value="price-desc">Maior Preço</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} cols={3} />
            ) : (
              <div className="py-16 text-center">
                <p className="text-gray-500 text-lg">Nenhum produto encontrado com os filtros selecionados.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default CategoryPage;
