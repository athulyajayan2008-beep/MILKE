import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_IMAGES } from '../data/products';
import { SmartImage } from '../components/SmartImage';

const PILLARS = [
  {
    number: '01.',
    title: 'Pure Restraint',
    text: 'We strip away unnecessary steps and fleeting trends, focusing only on essential formulations that deserve space on your shelf.',
  },
  {
    number: '02.',
    title: 'Tactile Calm',
    text: 'From frosted glass vessels to milky, featherlight emulsions, every interaction is designed to turn daily skincare into a quiet ritual.',
  },
  {
    number: '03.',
    title: 'Modern Confidence',
    text: 'Beauty should never conceal or overwhelm. MILKE celebrates balanced, luminous skin that feels authentically comfortable in any light.',
  },
];

export const About: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us — MILKE';
  }, []);

  return (
    <div>
      {/* Editorial Intro */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-3">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#1C1B1A] leading-[1.08] editorial-balance">
            Beauty, in its purest form.
          </h1>
          <p className="mt-6 text-[16px] leading-[1.75] text-[#1C1B1A]/75 max-w-lg">
            At MILKE, we believe beauty is more than a routine. It is a moment of care, confidence, and self-expression. Our philosophy celebrates simplicity, thoughtful essentials, and the beauty of everyday rituals.
          </p>
          <p className="mt-4 text-[15px] leading-[1.75] text-[#1C1B1A]/70 max-w-lg">
            Born from a desire to slow down crowded morning shelves, every visual detail—from soft warm ivory tones to timeless minimalist silhouettes—reflects our commitment to quiet modern luxury.
          </p>
        </div>

        <div className="lg:col-span-6">
          <SmartImage
            src={BRAND_IMAGES.heroLuxuryEditorial}
            alt="MILKE frosted glass serum and pearl moisturizer jar beside silky cream smear on travertine stone"
            loading="eager"
            containerClassName="aspect-[4/3] w-full"
            imgStyle={{ objectPosition: '58% 55%' }}
          />
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="bg-[#E9E2D4]/80 border-y border-[#D6D0C6]/40">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-24">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B1A] mb-12">
            What Guides Every Formula
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.number} className="border-t border-[#1C1B1A]/20 pt-6">
                <span className="text-[12px] tabular-nums text-[#6B6762]">{pillar.number}</span>
                <h3 className="font-serif text-2xl font-normal text-[#1C1B1A] mt-2 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#1C1B1A]/75">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Editorial Split */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <SmartImage
            src={BRAND_IMAGES.glassSkinDropper}
            alt="Crystal frosted glass MILKE hydration serum glistening with water droplets"
            containerClassName="aspect-[3/4] w-full"
            imgStyle={{ objectPosition: '50% 50%' }}
          />
        </div>
        <div className="lg:col-span-7 lg:pl-8 max-w-xl">
          <p className="text-[12px] tracking-[0.16em] text-[#6B6762] mb-3 uppercase">
            Everyday Rituals
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B1A] leading-tight editorial-balance">
            Designed to linger softly in your space.
          </h2>
          <p className="mt-5 text-[15px] leading-[1.75] text-[#1C1B1A]/75">
            Our curated demonstration collection showcases twenty-three foundational products across skincare, face care, body care, and daily essentials—ready to evolve alongside MILKE as our full product line comes to life.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="px-7 py-3.5 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
            >
              Explore Collection
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3.5 text-[13px] tracking-[0.06em] border border-[#1C1B1A]/30 text-[#1C1B1A] hover:border-[#1C1B1A] transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
