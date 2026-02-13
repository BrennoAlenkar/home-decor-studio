import { memo, useCallback } from 'react';
import type { FC } from 'react';
import { useCart } from '../hooks/useCart';
import CartItemRow from './CartItemRow';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: FC<CartDrawerProps> = memo(({ isOpen, onClose }) => {
  const { items, totalPrice, removeItem, updateQuantity } = useCart();

  const handleUpdateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
    } else {
      updateQuantity(id, quantity);
    }
  }, [updateQuantity, removeItem]);

  // Memoize handlers to prevent re-renders
  const handleRemove = useCallback((id: string) => {
    removeItem(id);
  }, [removeItem]);

  const isEmpty = items.length === 0;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-lg z-50 flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho de compras"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 sm:p-6 border-b">
          <h2 className="heading-md">Carrinho</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Fechar carrinho"
            type="button"
          >
            <svg
              className="w-6 h-6 text-dark"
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

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {isEmpty ? (
            <p className="text-center text-muted py-8">
              Seu carrinho está vazio
            </p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!isEmpty && (
          <div className="border-t p-4 sm:p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-dark">Total:</span>
              <span className="text-lg sm:text-xl font-bold text-secondary">
                R$ {totalPrice.toFixed(2)}
              </span>
            </div>
            <button className="btn-primary w-full justify-center">
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </>
  );
});

CartDrawer.displayName = 'CartDrawer';

export default CartDrawer;
