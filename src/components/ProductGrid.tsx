import { memo } from 'react';
import type { FC, ReactNode } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  cols?: 2 | 3 | 4;
  children?: ReactNode;
}

const COL_CLASSES = {
  2: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
} as const;

const ProductGrid: FC<ProductGridProps> = memo(({
  products,
  cols = 4,
  children,
}) => {
  if (!products.length) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-lg">Nenhum produto disponível no momento</p>
      </div>
    );
  }

  return (
    <>
      <div className={`grid ${COL_CLASSES[cols]} gap-6`}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
      {children}
    </>
  );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;
