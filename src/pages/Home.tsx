import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Hero } from '../components/Hero';
import { CategorySection } from '../components/CategorySection';
import { ProductGrid } from '../components/ProductGrid';
import { Newsletter } from '../components/Newsletter';
import { SmartImage } from '../components/SmartImage';
import { BRAND_IMAGES, PRODUCTS, TESTIMONIALS } from '../data/products';

export const Home: React.FC = () => {
  useEffect(() => {
    document.title = 'MILKE — Beauty, in its purest form.';
  }, []);

  return (
    <div>
      {/* B. Hero Section */}
      <Hero />

      {/* C. Featured Categories */}
      <CategorySection />

      {/* D. Best Sellers Section — Warm Beige Canvas */}
      <section className="border-t border-[#D6D0C6]/70 bg-[#F3EFE6]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[12px] tracking-[0.16em] text-[#6B6762] mb-2 uppercase">
                Most Loved
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#1C1B1A] editorial-balance">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-[13px] tracking-[0.04em] text-[#1C1B1A] hover:text-[#6B6762] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Shop all essentials</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <ProductGrid products={PRODUCTS.filter((p) => p.featured).slice(0, 8)} />

          <div className="mt-14 text-center space-y-4">
            <Link
              to="/shop"
              className="inline-block px-9 py-3.5 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#FFFFFF] hover:bg-[#33312E] transition-colors duration-200 whitespace-nowrap"
            >
              View All {PRODUCTS.length} Essentials
            </Link>
            <p className="text-[12px] text-[#6B6762]">
              Demonstration catalog — product descriptions, ratings, and INR pricing shown are illustrative sample content.
            </p>
          </div>
        </div>
      </section>

      {/* E. Brand Story Section — Soft Sand Beige Background */}
      <section className="bg-[#E9E2D4] border-y border-[#D6D0C6]/70">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <SmartImage
              src={BRAND_IMAGES.clayMaskBeige}
              alt="MILKE matte beige ceramic mask jar revealing smooth pale clay cream on raw limestone"
              containerClassName="aspect-[4/3] w-full"
              imgStyle={{ objectPosition: '50% 54%' }}
            />
          </div>

          <div className="lg:col-span-6 lg:pl-6 max-w-lg">
            <p className="text-[12px] tracking-[0.16em] text-[#6B6762] mb-3 uppercase">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] font-normal text-[#1C1B1A] leading-[1.1] editorial-balance">
              Beauty Begins With <em className="italic font-normal">Simplicity.</em>
            </h2>
            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.75] text-[#1C1B1A]/75">
              At MILKE, we believe beauty is more than a routine. It is a moment of care, confidence, and self-expression. Our philosophy celebrates simplicity, thoughtful essentials, and the beauty of everyday rituals.
            </p>
            <div className="mt-9">
              <Link
                to="/about"
                className="inline-block px-7 py-3.5 text-[13px] tracking-[0.06em] border border-[#1C1B1A] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#FFFFFF] transition-colors duration-200 whitespace-nowrap"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* F. Promotional Banner — Olive Green Background ONLY, Normal White/Black UI */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-24">
        <div className="relative overflow-hidden bg-[#556046] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-14 lg:py-20">
            <p className="text-[12px] tracking-[0.16em] text-[#E6E3DC] mb-3 uppercase">
              Everyday Edit
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] font-normal text-[#FFFFFF] leading-[1.1] editorial-balance">
              Your Everyday <em className="italic font-normal">Beauty</em> Essentials
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#FFFFFF]/85 max-w-sm">
              Discover the little luxuries that make every day feel special.
            </p>
            <div className="mt-9">
              <Link
                to="/shop"
                className="inline-block px-8 py-3.5 text-[13px] tracking-[0.06em] bg-[#FFFFFF] text-[#1C1B1A] hover:bg-[#F3EFE6] transition-colors duration-200 whitespace-nowrap"
              >
                Shop Now
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-[320px] lg:h-[430px]">
            <SmartImage
              src={BRAND_IMAGES.goldenElixirGlow}
              alt="Faceted clear glass MILKE glow elixir bottle with luminous golden droplet on cream marble"
              containerClassName="w-full h-full"
              imgStyle={{ objectPosition: '50% 48%' }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* G. Customer Testimonials — Warm Beige Canvas, Normal Charcoal & Gold Stars */}
      <section className="border-t border-[#D6D0C6]/70 bg-[#F3EFE6]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28">
          <div className="text-center max-w-lg mx-auto mb-14">
            <p className="text-[12px] tracking-[0.16em] text-[#6B6762] mb-2 uppercase">
              Community Notes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#1C1B1A] editorial-balance">
              Reflections on the Ritual
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {TESTIMONIALS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col border-t border-[#D6D0C6] pt-7"
              >
                <div className="flex items-center gap-1 mb-5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#B59457] text-[#B59457]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <blockquote className="font-serif text-[21px] leading-[1.52] text-[#1C1B1A] flex-1">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-[13px] text-[#6B6762]">
                  <span className="font-medium text-[#1C1B1A]">{review.name}</span>
                  <span className="mx-2 text-[#D6D0C6]">·</span>
                  <span>{review.location}</span>
                  <span className="block text-[12px] text-[#6B6762] mt-0.5">
                    {review.product}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-12 text-[12px] text-[#6B6762] text-center">
            Illustrative sample customer reviews shown for demonstration.
          </p>
        </div>
      </section>

      {/* H. Newsletter Section */}
      <Newsletter />
    </div>
  );
};
