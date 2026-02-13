import { memo, useCallback } from 'react';
import type { FC } from 'react';
import type { CartItem } from '../context/CartContext';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

const CartItemRow: FC<CartItemRowProps> = memo(({ item, onUpdateQuantity, onRemove }) => {
  const handleMinus = useCallback(() => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
    } else {
      onRemove(item.id);
    }
  }, [item.quantity, item.id, onUpdateQuantity, onRemove]);

  const handlePlus = useCallback(() => {
    onUpdateQuantity(item.id, item.quantity + 1);
  }, [item.quantity, item.id, onUpdateQuantity]);

  const handleDelete = useCallback(() => {
    onRemove(item.id);
  }, [item.id, onRemove]);

  const subtotal = (item.price || 0) * item.quantity;

  return (
    <div className="flex gap-4 pb-4 border-b last:border-b-0">
      {/* Produto info */}
      <div className="flex-1">
        <h3 className="font-semibold text-dark text-sm sm:text-base">
          {item.name}
        </h3>
        <p className="text-muted text-xs sm:text-sm mt-1">
          R$ {item.price?.toFixed(2)}
        </p>

        {/* Quantity controls */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={handleMinus}
            className="p-1 hover:bg-accent rounded transition-colors"
            aria-label="Diminuir quantidade"
            type="button"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 12H4"
              />
            </svg>
          </button>

          <span className="w-8 text-center font-medium text-sm">
            {item.quantity}
          </span>

          <button
            onClick={handlePlus}
            className="p-1 hover:bg-accent rounded transition-colors"
            aria-label="Aumentar quantidade"
            type="button"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>

          <div className="flex-1" />

          <button
            onClick={handleDelete}
            className="p-1 hover:bg-red-50 rounded transition-colors"
            aria-label="Remover do carrinho"
            type="button"
          >
            <svg
              className="w-4 h-4 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Subtotal */}
      <div className="text-right">
        <p className="font-semibold text-secondary text-sm sm:text-base">
          R$ {subtotal.toFixed(2)}
        </p>
      </div>
    </div>
  );
});

CartItemRow.displayName = 'CartItemRow';

export default CartItemRow;
