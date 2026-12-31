import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { SmartImage } from './SmartImage';

export const CategorySection: React.FC = () => {
  return (
    <section className="mx-auto max-w-[1320px] px-5 sm:px-8 py-20 lg:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-2">
            Curated Edit
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B1A] editorial-balance">
            Shop by Category
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[13px] tracking-[0.04em] text-[#1C1B1A] hover:text-[#6B6762] transition-colors whitespace-nowrap shrink-0"
        >
          <span>View all products</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
        {CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            to={`/shop?category=${category.slug}`}
            className="group flex flex-col"
          >
            <SmartImage
              src={category.image.src}
              alt={category.image.alt}
              containerClassName="aspect-[3/4] w-full mb-5"
              imgStyle={{
                objectPosition: category.image.objectPosition || '50% 50%',
                transform: category.image.scale ? `scale(${category.image.scale})` : undefined,
              }}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <h3 className="font-serif text-[23px] font-normal text-[#1C1B1A] leading-snug">
              {category.title}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#1C1B1A]/70">
              {category.subtitle}
            </p>
            <span className="mt-3.5 inline-flex items-center gap-1.5 text-[12px] tracking-[0.06em] text-[#1C1B1A] border-b border-transparent group-hover:border-[#1C1B1A] self-start pb-0.5 transition-colors">
              <span>Explore</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
