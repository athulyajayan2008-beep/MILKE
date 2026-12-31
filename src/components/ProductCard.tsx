import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Product, formatINR, getDiscountPercent } from '../data/products';
import { useCart } from '../context/CartContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const saved = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="group flex flex-col h-full">
      <div className="relative mb-4">
        <Link to={`/product/${product.slug}`} className="block">
          <SmartImage
            src={product.image.src}
            alt={product.image.alt}
            containerClassName="aspect-[3/4] w-full"
            imgStyle={{
              objectPosition: product.image.objectPosition || '50% 50%',
              transform: product.image.scale ? `scale(${product.image.scale})` : undefined,
            }}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Quiet editorial label — crisp neutral white backdrop & normal charcoal text */}
        {product.note && (
          <span className="pointer-events-none absolute top-3.5 left-3.5 text-[11px] tracking-[0.06em] text-[#1C1B1A] bg-[#FFFFFF]/90 backdrop-blur-sm px-2.5 py-1">
            {product.note}
          </span>
        )}

        {/* Wishlist toggle — classic neutral style */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-[#FFFFFF]/90 backdrop-blur-sm text-[#1C1B1A] hover:bg-[#FFFFFF] transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${saved ? 'fill-[#1C1B1A] text-[#1C1B1A]' : 'text-[#1C1B1A]/75'}`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Clean unboxed normal-color metadata */}
      <div className="flex items-center justify-between gap-2 text-[12px] text-[#6B6762] mb-1.5">
        <span className="truncate">{product.categoryLabel}</span>
        <span className="inline-flex items-center gap-1 tabular-nums shrink-0 text-[#1C1B1A]/80">
          <Star className="w-3 h-3 fill-[#B59457] text-[#B59457]" strokeWidth={1.5} />
          {product.rating.toFixed(1)}
        </span>
      </div>

      <Link
        to={`/product/${product.slug}`}
        className="font-serif text-[20px] sm:text-[22px] font-normal text-[#1C1B1A] leading-snug hover:text-[#6B6762] transition-colors"
      >
        {product.name}
      </Link>

      <div className="mt-1.5 flex items-baseline gap-2.5 tabular-nums">
        <span className="text-[14px] font-medium text-[#1C1B1A]">
          {formatINR(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-[13px] text-[#6B6762] line-through">
            {formatINR(product.originalPrice)}
          </span>
        )}
        {discount && (
          <span className="text-[12px] text-[#6B6762]">
            {discount}% off
          </span>
        )}
      </div>

      <div className="mt-auto pt-4">
        <button
          type="button"
          onClick={() => addToCart(product.id, 1)}
          className="w-full py-2.5 px-4 text-[12px] tracking-[0.06em] border border-[#1C1B1A]/25 text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#FFFFFF] hover:border-[#1C1B1A] transition-colors duration-200 whitespace-nowrap"
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
};
