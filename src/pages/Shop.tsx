import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Search, X } from 'lucide-react';
import { CategorySlug, PRODUCTS } from '../data/products';
import { ProductGrid } from '../components/ProductGrid';
import { useCart } from '../context/CartContext';

const FILTER_TABS: Array<{ slug: CategorySlug; label: string }> = [
  { slug: 'all', label: 'All Essentials' },
  { slug: 'skincare', label: 'Skincare' },
  { slug: 'face-care', label: 'Face Care' },
  { slug: 'body-care', label: 'Body Care' },
  { slug: 'beauty-essentials', label: 'Beauty Essentials' },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useCart();

  const initialCategory = (searchParams.get('category') as CategorySlug) || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [activeCategory, setActiveCategory] = useState<CategorySlug>(
    FILTER_TABS.some((t) => t.slug === initialCategory) ? initialCategory : 'all'
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlySaved, setOnlySaved] = useState(false);

  useEffect(() => {
    document.title = 'Shop Collection — MILKE';
  }, []);

  useEffect(() => {
    const paramCat = (searchParams.get('category') as CategorySlug) || 'all';
    if (FILTER_TABS.some((t) => t.slug === paramCat)) {
      setActiveCategory(paramCat);
    }
    const paramQ = searchParams.get('q') || '';
    setSearchQuery(paramQ);
  }, [searchParams]);

  const handleCategoryChange = (slug: CategorySlug) => {
    setActiveCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      if (onlySaved && !wishlist.includes(product.id)) return false;
      if (q) {
        const hay = `${product.name} ${product.categoryLabel} ${product.subtitle} ${product.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, searchQuery, sortBy, onlySaved, wishlist]);

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setOnlySaved(false);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 lg:py-20">
      {/* Header */}
      <div className="max-w-xl mb-12">
        <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-2">
          The Collection
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B1A] leading-tight">
          Thoughtful Daily Essentials
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#1C1B1A]/70">
          Curated skincare, body care, and finishing rituals crafted for calm, radiant simplicity. All sample prices are listed in Indian Rupees (₹).
        </p>
      </div>

      {/* Interactive Filter & Sort Toolbar */}
      <div className="border-y border-[#D6D0C6]/50 py-5 mb-12 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => handleCategoryChange(tab.slug)}
                className={`text-[13px] tracking-[0.04em] pb-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#1C1B1A] border-[#1C1B1A] font-medium'
                    : 'text-[#6B6762] border-transparent hover:text-[#1C1B1A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[220px] max-w-xs">
              <Search
                className="w-4 h-4 text-[#6B6762] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by product name..."
                aria-label="Search products"
                className="w-full bg-[#FFFFFF] border border-[#D6D0C6]/70 pl-9 pr-8 py-2 text-[13px] text-[#1C1B1A] placeholder:text-[#6B6762] focus:outline-none focus:border-[#1C1B1A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6762] hover:text-[#1C1B1A]"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlySaved((v) => !v)}
              aria-pressed={onlySaved}
              className={`inline-flex items-center gap-2 px-4 py-2 text-[12px] tracking-[0.04em] border transition-colors whitespace-nowrap shrink-0 ${
                onlySaved
                  ? 'bg-[#1C1B1A] text-[#F3EFE6] border-[#1C1B1A]'
                  : 'border-[#D6D0C6]/80 text-[#1C1B1A]/80 hover:border-[#1C1B1A]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlySaved ? 'fill-[#F3EFE6]' : ''}`} strokeWidth={1.5} />
              <span>Saved ({wishlist.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-4 justify-between sm:justify-end">
            <span className="text-[12px] text-[#6B6762] tabular-nums whitespace-nowrap">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
            <label className="sr-only" htmlFor="sort-select">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#FFFFFF] border border-[#D6D0C6]/70 px-3.5 py-2 text-[13px] text-[#1C1B1A] focus:outline-none focus:border-[#1C1B1A]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center bg-[#E9E2D4]/60">
          <p className="font-serif text-3xl text-[#1C1B1A] mb-3">No matching essentials</p>
          <p className="text-[14px] text-[#1C1B1A]/70 mb-6 max-w-sm mx-auto">
            Try adjusting your category filter, search query, or wishlist view.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-3 text-[12px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </div>
  );
};
