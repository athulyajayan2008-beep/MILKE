import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import { SmartImage } from './SmartImage';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    detailedItems,
    cartCount,
    subtotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 2500;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-[#1C1B1A]/30 backdrop-blur-[1px] animate-fade-in"
        onClick={closeCart}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#F3EFE6] h-full flex flex-col border-l border-[#D6D0C6]/50 animate-drawer-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D6D0C6]/45 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-normal text-[#1C1B1A]">
            Your Bag <span className="text-[15px] font-sans text-[#6B6762] tabular-nums ml-1">({cartCount})</span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-[#1C1B1A]/75 hover:text-[#1C1B1A] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {detailedItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <p className="font-serif text-2xl text-[#1C1B1A] mb-2">Your bag is empty</p>
            <p className="text-[14px] text-[#1C1B1A]/65 mb-7 max-w-xs leading-relaxed">
              Explore our thoughtfully formulated skincare and everyday beauty essentials.
            </p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="px-7 py-3 text-[12px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Complimentary shipping note */}
            <div className="px-6 py-3 bg-[#E9E2D4] text-[12px] text-[#1C1B1A]/80 border-b border-[#D6D0C6]/35">
              {remaining === 0 ? (
                <span>Complimentary standard shipping unlocked (demo threshold).</span>
              ) : (
                <span>
                  Add <strong className="font-medium tabular-nums">{formatINR(remaining)}</strong> more for complimentary shipping (demo threshold).
                </span>
              )}
            </div>

            {/* Line Items */}
            <div className="flex-1 overflow-y-auto px-6 divide-y divide-[#D6D0C6]/40">
              {detailedItems.map(({ product, quantity }) => (
                <div key={product.id} className="py-5 flex gap-4">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="w-20 h-24 shrink-0"
                  >
                    <SmartImage
                      src={product.image.src}
                      alt={product.image.alt}
                      containerClassName="w-full h-full"
                      imgStyle={{
                        objectPosition: product.image.objectPosition || '50% 50%',
                        transform: product.image.scale ? `scale(${product.image.scale})` : undefined,
                      }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="font-serif text-[18px] text-[#1C1B1A] hover:text-[#6B6762] transition-colors block truncate leading-snug"
                        >
                          {product.name}
                        </Link>
                        <p className="text-[12px] text-[#6B6762] mt-0.5">{product.volume}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-[#6B6762] hover:text-[#1C1B1A] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-[#D6D0C6]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1C1B1A] hover:bg-[#E9E2D4] transition-colors"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                        <span className="w-8 text-center text-[12px] tabular-nums text-[#1C1B1A]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#1C1B1A] hover:bg-[#E9E2D4] transition-colors"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="text-[14px] font-medium tabular-nums text-[#1C1B1A]">
                        {formatINR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-6 bg-[#F3EFE6] border-t border-[#D6D0C6]/50 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] tracking-[0.04em] text-[#1C1B1A]/75">Subtotal</span>
                <span className="font-serif text-2xl tabular-nums text-[#1C1B1A]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <p className="text-[12px] text-[#6B6762] leading-relaxed">
                Frontend demonstration storefront only. No live payments or orders are processed.
              </p>
              <Link
                to="/cart"
                onClick={closeCart}
                className="block w-full py-3.5 text-center text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
              >
                View Full Bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
