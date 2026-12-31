import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, Minus, Plus, Star } from 'lucide-react';
import { PRODUCTS, formatINR, getDiscountPercent } from '../data/products';
import { useCart } from '../context/CartContext';
import { SmartImage } from '../components/SmartImage';
import { ProductGrid } from '../components/ProductGrid';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { addToCart, toggleWishlist, isInWishlist, openCart } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
    if (product) {
      document.title = `${product.name} — MILKE`;
    } else {
      document.title = 'Product Not Found — MILKE';
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[720px] px-5 py-28 text-center">
        <h1 className="font-serif text-4xl text-[#1C1B1A] mb-4">Product not found</h1>
        <p className="text-[15px] text-[#1C1B1A]/70 mb-8">
          We could not find the product you were looking for.
        </p>
        <Link
          to="/shop"
          className="inline-block px-7 py-3 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
        >
          Back to Collection
        </Link>
      </div>
    );
  }

  const saved = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const activeImage = product.gallery[selectedImageIdx] || product.image;
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToBag = () => {
    addToCart(product.id, quantity);
    openCart();
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-10 lg:py-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[12px] text-[#6B6762] mb-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 hover:text-[#1C1B1A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back to Shop</span>
        </Link>
        <span aria-hidden="true">·</span>
        <Link
          to={`/shop?category=${product.category}`}
          className="hover:text-[#1C1B1A] transition-colors"
        >
          {product.categoryLabel}
        </Link>
      </div>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <SmartImage
            src={activeImage.src}
            alt={activeImage.alt}
            loading="eager"
            containerClassName="aspect-[3/4] sm:aspect-[4/4] lg:aspect-[4/5] w-full"
            imgStyle={{
              objectPosition: activeImage.objectPosition || '50% 50%',
              transform: activeImage.scale ? `scale(${activeImage.scale})` : undefined,
            }}
          />

          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`border transition-colors ${
                    idx === selectedImageIdx
                      ? 'border-[#1C1B1A]'
                      : 'border-transparent hover:border-[#D6D0C6]'
                  }`}
                >
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    containerClassName="aspect-square w-full"
                    imgStyle={{
                      objectPosition: img.objectPosition || '50% 50%',
                      transform: img.scale ? `scale(${img.scale})` : undefined,
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Details Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-2 text-[12px] text-[#6B6762] mb-3">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{product.volume}</span>
            {product.note && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#1C1B1A]/75">{product.note}</span>
              </>
            )}
          </div>

          <h1 className="font-serif text-4xl sm:text-[44px] font-normal text-[#1C1B1A] leading-[1.1]">
            {product.name}
          </h1>

          <p className="mt-2 text-[15px] text-[#1C1B1A]/65">{product.subtitle}</p>

          <div className="mt-4 flex items-center gap-2 text-[13px] text-[#1C1B1A]/80 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#B59457] text-[#B59457]" strokeWidth={1.5} />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[#D6D0C6]">|</span>
            <span className="text-[#6B6762]">{product.reviewCount} sample reviews</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3 tabular-nums">
            <span className="font-serif text-3xl text-[#1C1B1A]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[16px] text-[#6B6762] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {discount && (
              <span className="text-[13px] text-[#1C1B1A]/70">
                Save {discount}%
              </span>
            )}
          </div>

          <p className="mt-6 text-[15px] leading-[1.72] text-[#1C1B1A]/80">
            {product.description}
          </p>

          {/* Quantity & Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="inline-flex items-center border border-[#D6D0C6] self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-12 flex items-center justify-center text-[#1C1B1A] hover:bg-[#E9E2D4] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
              <span className="w-12 text-center text-[14px] tabular-nums text-[#1C1B1A]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-11 h-12 flex items-center justify-center text-[#1C1B1A] hover:bg-[#E9E2D4] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 h-12 px-7 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors whitespace-nowrap"
            >
              Add to Bag — {formatINR(product.price * quantity)}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={saved}
              className="w-12 h-12 shrink-0 border border-[#D6D0C6] flex items-center justify-center text-[#1C1B1A] hover:border-[#1C1B1A] transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${saved ? 'fill-[#1C1B1A] text-[#1C1B1A]' : ''}`}
                strokeWidth={1.5}
              />
            </button>
          </div>

          <p className="mt-3 text-[12px] text-[#6B6762]">
            Demonstration product page — no live payments or shipments are processed.
          </p>

          {/* Details Sections */}
          <div className="mt-10 border-t border-[#D6D0C6]/50 divide-y divide-[#D6D0C6]/40">
            <div className="py-5">
              <h2 className="text-[12px] tracking-[0.1em] text-[#6B6762] mb-3">
                Key Benefits
              </h2>
              <ul className="space-y-2.5">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-[14px] text-[#1C1B1A]/80">
                    <Check className="w-4 h-4 text-[#6B6762] shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-5">
              <h2 className="text-[12px] tracking-[0.1em] text-[#6B6762] mb-2">
                How to Use
              </h2>
              <p className="text-[14px] leading-relaxed text-[#1C1B1A]/80">
                {product.ritual}
              </p>
            </div>

            <div className="py-5">
              <h2 className="text-[12px] tracking-[0.1em] text-[#6B6762] mb-2">
                Key Notes &amp; Skin Suitability
              </h2>
              <p className="text-[14px] text-[#1C1B1A]/80">
                {product.keyIngredients.join(' · ')}
              </p>
              <p className="mt-2 text-[13px] text-[#6B6762]">
                Suited for: {product.skinTypes}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Essentials */}
      <section className="mt-24 pt-16 border-t border-[#D6D0C6]/40">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B1A]">
            Complete Your Ritual
          </h2>
          <Link
            to="/shop"
            className="text-[13px] tracking-[0.04em] text-[#1C1B1A] hover:text-[#6B6762] transition-colors whitespace-nowrap"
          >
            View all
          </Link>
        </div>
        <ProductGrid products={related} />
      </section>
    </div>
  );
};
