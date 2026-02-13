import type { FC } from 'react';
import { useCallback, memo } from 'react';
import type { Product } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = memo(({ product }) => {
  const [ref, isVisible] = useIntersectionObserver();
  const { addItem } = useCart();

  const handleAddToCart = useCallback(() => {
    addItem(product, 1);
  }, [product, addItem]);

  return (
    <div
      ref={ref}
      className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in"
    >
      {/* Image container with lazy loading */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {isVisible ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-muted uppercase tracking-widest font-medium">{product.category}</p>
        <h3 className="heading-sm mt-2 text-dark line-clamp-2 h-14">{product.name}</h3>
        <p className="text-muted text-sm mt-2 line-clamp-2 h-10">{product.description}</p>

        {product.price && (
          <p className="text-lg font-bold text-secondary mt-3">
            R$ {product.price.toFixed(2)}
          </p>
        )}

        <button
          onClick={handleAddToCart}
          className="btn-primary w-full mt-4 text-sm font-medium hover:scale-105 transition-transform"
          aria-label={`Adicionar ${product.name} ao carrinho`}
          type="button"
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
