import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS, formatINR } from '../data/products';
import { SmartImage } from './SmartImage';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Skincare', to: '/shop?category=skincare' },
  { label: 'Body Care', to: '/shop?category=body-care' },
  { label: 'About Us', to: '/about' },
];

export const Navbar: React.FC = () => {
  const { cartCount, openCart, wishlist, addToCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const isNavActive = (to: string): boolean => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (to === '/') return location.pathname === '/';
    if (to === '/shop') return location.pathname === '/shop' && cat !== 'skincare' && cat !== 'body-care';
    if (to === '/shop?category=skincare') return location.pathname === '/shop' && cat === 'skincare';
    if (to === '/shop?category=body-care') return location.pathname === '/shop' && cat === 'body-care';
    return location.pathname === to;
  };

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setAccountOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F3EFE6]/95 backdrop-blur-md border-b border-[#D6D0C6]/45">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-serif text-[26px] md:text-[30px] font-normal tracking-[0.22em] text-[#1C1B1A] whitespace-nowrap shrink-0 leading-none"
            aria-label="MILKE Home"
          >
            MILKE
          </Link>

          {/* Zone 2: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.04em] text-[#1C1B1A]/75"
          >
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1C1B1A] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#1C1B1A] after:transition-all after:duration-200 ${
                    active ? 'text-[#1C1B1A] after:w-full' : 'after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setAccountOpen(false);
                setMobileOpen(false);
              }}
              aria-label="Search products"
              className="w-10 h-10 flex items-center justify-center text-[#1C1B1A]/80 hover:text-[#1C1B1A] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => {
                setAccountOpen(true);
                setSearchOpen(false);
                setMobileOpen(false);
              }}
              aria-label="Account and saved items"
              className="relative w-10 h-10 hidden sm:flex items-center justify-center text-[#1C1B1A]/80 hover:text-[#1C1B1A] transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 text-[10px] font-medium tabular-nums text-[#1C1B1A]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                openCart();
                setSearchOpen(false);
                setMobileOpen(false);
              }}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="h-10 px-2 flex items-center gap-1.5 text-[#1C1B1A] hover:text-[#6B6762] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="text-[12px] font-medium tabular-nums min-w-[1ch]">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen((v) => !v);
                setSearchOpen(false);
              }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 flex lg:hidden items-center justify-center text-[#1C1B1A]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#F3EFE6] border-t border-[#D6D0C6]/40 px-5 py-6 animate-fade-in">
            <nav className="flex flex-col space-y-1">
              {[...NAV_LINKS, { label: 'Contact', to: '/contact' }, { label: 'Shopping Bag', to: '/cart' }].map(
                (item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-[15px] text-[#1C1B1A] border-b border-[#D6D0C6]/30 last:border-b-0 flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                  </Link>
                )
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAccountOpen(true);
                }}
                className="pt-4 pb-1 text-left text-[14px] text-[#6B6762] flex items-center gap-2"
              >
                <Heart className="w-4 h-4" strokeWidth={1.5} />
                <span>Saved Wishlist ({wishlist.length})</span>
              </button>
            </nav>
          </div>
        )}

        {/* Inline Search Panel */}
        {searchOpen && (
          <div className="bg-[#F3EFE6] border-t border-[#D6D0C6]/45 animate-fade-in">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-6">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-4 border-b border-[#1C1B1A]/30 pb-3">
                <Search className="w-4 h-4 text-[#6B6762] shrink-0" strokeWidth={1.5} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search serums, moisturizers, sunscreen..."
                  autoFocus
                  className="w-full bg-transparent text-[15px] text-[#1C1B1A] placeholder:text-[#6B6762] focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-[12px] tracking-[0.06em] text-[#1C1B1A] hover:text-[#6B6762] whitespace-nowrap shrink-0"
                >
                  View All
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 text-[#6B6762] hover:text-[#1C1B1A]"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </form>

              <div className="mt-6">
                <p className="text-[12px] text-[#6B6762] mb-4">
                  {query.trim() ? `Matches (${searchResults.length})` : 'Popular Essentials'}
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-[14px] text-[#6B6762] py-4">
                    No products matched &ldquo;{query}&rdquo;. Try searching for serum, cream, or SPF.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    {searchResults.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group flex flex-col"
                      >
                        <SmartImage
                          src={product.image.src}
                          alt={product.image.alt}
                          containerClassName="aspect-[3/4] w-full mb-2.5"
                          imgStyle={{
                            objectPosition: product.image.objectPosition || '50% 50%',
                            transform: product.image.scale ? `scale(${product.image.scale})` : undefined,
                          }}
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <span className="text-[13px] text-[#1C1B1A] group-hover:text-[#6B6762] transition-colors">
                          {product.name}
                        </span>
                        <span className="text-[12px] text-[#6B6762] tabular-nums mt-0.5">
                          {formatINR(product.price)}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Account & Wishlist Slide-Over (Static Demo) */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Account and saved items">
          <div
            className="fixed inset-0 bg-[#1C1B1A]/30 backdrop-blur-[1px] animate-fade-in"
            onClick={() => setAccountOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-md bg-[#F3EFE6] h-full flex flex-col animate-drawer-in border-l border-[#D6D0C6]/50">
            <div className="px-6 py-5 border-b border-[#D6D0C6]/40 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-normal text-[#1C1B1A]">Your Account</h2>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account panel"
                className="w-9 h-9 flex items-center justify-center text-[#1C1B1A]/70 hover:text-[#1C1B1A]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              <div className="border-b border-[#D6D0C6]/40 pb-6">
                <p className="text-[12px] text-[#6B6762] mb-2">Guest Preview</p>
                <p className="text-[14px] leading-relaxed text-[#1C1B1A]/80">
                  MILKE runs in static storefront preview mode with no backend sign-in required. Your shopping bag and saved wishlist stay stored safely in this browser.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-xl text-[#1C1B1A]">Saved Wishlist</h3>
                  <span className="text-[12px] text-[#6B6762] tabular-nums">
                    {savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {savedProducts.length === 0 ? (
                  <div className="py-8 text-center bg-[#E9E2D4]/60">
                    <p className="text-[14px] text-[#1C1B1A]/70 mb-4">
                      You have not saved any products yet.
                    </p>
                    <Link
                      to="/shop"
                      onClick={() => setAccountOpen(false)}
                      className="inline-block px-5 py-2.5 text-[12px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
                    >
                      Explore Collection
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-[#D6D0C6]/40">
                    {savedProducts.map((product) => (
                      <div key={product.id} className="py-4 flex gap-4">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setAccountOpen(false)}
                          className="w-16 h-20 shrink-0"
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
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={() => setAccountOpen(false)}
                              className="text-[14px] text-[#1C1B1A] hover:text-[#6B6762] transition-colors block truncate"
                            >
                              {product.name}
                            </Link>
                            <p className="text-[12px] text-[#6B6762] tabular-nums mt-0.5">
                              {formatINR(product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product.id, 1);
                              setAccountOpen(false);
                              openCart();
                            }}
                            className="self-start text-[12px] text-[#1C1B1A] underline underline-offset-4 hover:text-[#6B6762] transition-colors"
                          >
                            Move to Bag
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
