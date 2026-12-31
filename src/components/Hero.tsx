import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/products';
import { SmartImage } from './SmartImage';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#E9E2D4] overflow-hidden">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[560px] lg:min-h-[670px]">
        {/* Editorial Copy Column — Warm Beige Background, Normal Charcoal Ink */}
        <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16 lg:py-20 bg-[#F3EFE6] lg:bg-[#E9E2D4] animate-fade-in-up">
          <p className="text-[12px] tracking-[0.18em] text-[#6B6762] mb-6 uppercase">
            Beauty, in its purest form
          </p>

          <h1
            className="font-serif font-normal text-[#1C1B1A] leading-[1.03] tracking-[-0.02em] editorial-balance max-w-md"
            style={{ fontSize: 'clamp(2.75rem, 4.7vw, 4.4rem)' }}
          >
            Your Beauty.
            <br />
            <em className="italic font-normal">Your Ritual.</em>
          </h1>

          <p className="mt-7 text-[15px] sm:text-[16px] leading-[1.72] text-[#1C1B1A]/75 max-w-sm">
            Discover thoughtfully curated beauty essentials designed to elevate your everyday skincare rituals.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#FFFFFF] hover:bg-[#33312E] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <Link
              to="/about"
              className="px-7 py-3.5 text-[13px] tracking-[0.06em] border border-[#1C1B1A]/35 text-[#1C1B1A] hover:border-[#1C1B1A] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Discover MILKE
            </Link>
          </div>
        </div>

        {/* High-Fashion Editorial Photography Column */}
        <div className="lg:col-span-7 relative h-[400px] sm:h-[500px] lg:h-[670px]">
          <SmartImage
            src={BRAND_IMAGES.heroLuxuryEditorial}
            alt="MILKE frosted glass serum bottle and pearl moisturizer jar resting on warm travertine stone beside silky cream smear and water droplets"
            loading="eager"
            containerClassName="w-full h-full"
            imgStyle={{ objectPosition: '58% 55%' }}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Subtle Olive Green Background Promise Strip — Normal White Typography */}
      <div className="bg-[#556046] text-[#FFFFFF]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-2 text-[12px] tracking-[0.08em] text-[#FFFFFF]/90">
          <span>Thoughtfully Formulated</span>
          <span className="hidden sm:inline text-[#FFFFFF]/40" aria-hidden="true">·</span>
          <span>Small-Batch Skincare</span>
          <span className="hidden sm:inline text-[#FFFFFF]/40" aria-hidden="true">·</span>
          <span>Recyclable Glass Vessels</span>
          <span className="hidden sm:inline text-[#FFFFFF]/40" aria-hidden="true">·</span>
          <span>Cruelty-Free Standards</span>
        </div>
      </div>
    </section>
  );
};
