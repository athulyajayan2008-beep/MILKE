import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';
import { SmartImage } from '../components/SmartImage';

export const Cart: React.FC = () => {
  const { detailedItems, subtotal, cartCount, updateQuantity, removeFromCart, clearCart } =
    useCart();

  useEffect(() => {
    document.title = 'Shopping Bag — MILKE';
  }, []);

  const freeShippingThreshold = 2500;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto max-w-[720px] px-5 sm:px-8 py-28 text-center">
        <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-3">Shopping Bag</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B1A] mb-4">
          Your bag is currently empty
        </h1>
        <p className="text-[15px] text-[#1C1B1A]/70 leading-relaxed max-w-md mx-auto mb-9">
          Discover minimalist skincare and daily beauty essentials thoughtfully curated for your ritual.
        </p>
        <Link
          to="/shop"
          className="inline-block px-8 py-3.5 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 lg:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D6D0C6]/50">
        <div>
          <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-2">Shopping Bag</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B1A]">
            Your Selection{' '}
            <span className="font-sans text-lg text-[#6B6762] tabular-nums">({cartCount})</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-[12px] tracking-[0.06em] text-[#6B6762] hover:text-[#1C1B1A] underline underline-offset-4 transition-colors self-start sm:self-auto"
        >
          Clear bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10 items-start">
        {/* Items */}
        <div className="lg:col-span-8 divide-y divide-[#D6D0C6]/40">
          {detailedItems.map(({ product, quantity }) => (
            <div key={product.id} className="py-6 first:pt-0 flex gap-5 sm:gap-7">
              <Link
                to={`/product/${product.slug}`}
                className="w-24 h-32 sm:w-28 sm:h-36 shrink-0"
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
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] text-[#6B6762] mb-1">
                      {product.categoryLabel} · {product.volume}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-serif text-2xl font-normal text-[#1C1B1A] hover:text-[#6B6762] transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-[13px] text-[#1C1B1A]/70 tabular-nums">
                      {formatINR(product.price)} each
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="p-1.5 text-[#6B6762] hover:text-[#1C1B1A] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-5">
                  <div className="inline-flex items-center border border-[#D6D0C6]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label={`Decrease quantity of ${product.name}`}
                      className="w-9 h-9 flex items-center justify-center text-[#1C1B1A] hover:bg-[#E9E2D4] transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                    <span className="w-10 text-center text-[13px] tabular-nums text-[#1C1B1A]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity of ${product.name}`}
                      className="w-9 h-9 flex items-center justify-center text-[#1C1B1A] hover:bg-[#E9E2D4] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <span className="text-[16px] font-medium tabular-nums text-[#1C1B1A]">
                    {formatINR(product.price * quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4 bg-[#E9E2D4] p-7 sm:p-8 space-y-6 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-normal text-[#1C1B1A]">Bag Summary</h2>

          <div>
            <p className="text-[12px] text-[#1C1B1A]/75 mb-2">
              {remaining === 0
                ? 'Complimentary shipping threshold met (demonstration).'
                : `Add ${formatINR(remaining)} more for complimentary shipping (demonstration).`}
            </p>
            <div className="h-[2px] w-full bg-[#D6D0C6]/60 overflow-hidden">
              <div
                className="h-full bg-[#1C1B1A] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="space-y-3 text-[14px] border-t border-[#D6D0C6]/60 pt-5">
            <div className="flex justify-between text-[#1C1B1A]/80">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#1C1B1A]/80">
              <span>Shipping</span>
              <span>{remaining === 0 ? 'Complimentary' : 'Calculated at launch'}</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between border-t border-[#D6D0C6]/60 pt-5">
            <span className="text-[13px] tracking-[0.04em] text-[#1C1B1A]">Estimated Total</span>
            <span className="font-serif text-3xl tabular-nums text-[#1C1B1A]">
              {formatINR(subtotal)}
            </span>
          </div>

          <div className="bg-[#F3EFE6] border border-[#D6D0C6]/70 p-4 text-[12px] leading-relaxed text-[#1C1B1A]/75">
            <strong className="font-medium text-[#1C1B1A] block mb-1">
              Static Storefront Demonstration
            </strong>
            Checkout and payment processing are intentionally disabled because this site operates purely on the frontend with no backend or live order system.
          </div>

          <Link
            to="/shop"
            className="block w-full py-3.5 text-center text-[13px] tracking-[0.06em] border border-[#1C1B1A] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#F3EFE6] transition-colors"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
};
