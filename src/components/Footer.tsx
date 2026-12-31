import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

interface PolicyContent {
  title: string;
  body: string[];
}

const SUPPORT_POLICIES: Record<string, PolicyContent> = {
  faqs: {
    title: 'FAQs',
    body: [
      'Is this a live online store? No — this website is a static frontend demonstration built for MILKE. Cart, wishlist, and forms operate locally in your browser without a backend.',
      'Are the listed products and prices final? All product descriptions, ratings, testimonials, and Indian Rupee (₹) prices are illustrative placeholder content ready to be swapped with final catalog data.',
      'Where is my cart saved? Your shopping bag and wishlist are stored in your browser via localStorage so they persist between refreshes.',
    ],
  },
  shipping: {
    title: 'Shipping Information',
    body: [
      'MILKE orders are planned to dispatch thoughtfully within 2 business days across India in recyclable, minimal packaging.',
      'The complimentary shipping indicator in the shopping bag (₹2,500 threshold) is shown for demonstration purposes only.',
    ],
  },
  returns: {
    title: 'Returns & Refunds',
    body: [
      'As this is a demonstration storefront, no transactions or physical shipments occur. In a live launch, unopened products would be eligible for return or exchange within 14 days of delivery.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'This demonstration application does not send personal data, emails, or payment details to any external server. Any items added to your bag or wishlist remain strictly inside your browser storage.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'All content displayed across MILKE is illustrative demonstration copy created to preview the brand storefront experience. No binding purchase contracts are formed through this website.',
    ],
  },
};

export const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const policy = activePolicy ? SUPPORT_POLICIES[activePolicy] : null;

  return (
    <>
      <footer className="bg-[#556046] text-[#FFFFFF] border-t border-[#47513A]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Brand */}
            <div className="md:col-span-4 space-y-4">
              <Link
                to="/"
                className="font-serif text-[30px] tracking-[0.22em] text-[#FFFFFF] inline-block"
              >
                MILKE
              </Link>
              <p className="text-[14px] leading-relaxed text-[#FFFFFF]/80 max-w-xs">
                Beauty, in its purest form. Thoughtful skincare and daily essentials inspired by calm, timeless rituals.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2">
              <h3 className="text-[12px] tracking-[0.12em] text-[#E6E3DC] mb-4 uppercase">Quick Links</h3>
              <ul className="space-y-2.5 text-[14px] text-[#FFFFFF]/85">
                <li>
                  <Link to="/" className="hover:text-[#FFFFFF] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="hover:text-[#FFFFFF] transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FFFFFF] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FFFFFF] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Support */}
            <div className="md:col-span-3">
              <h3 className="text-[12px] tracking-[0.12em] text-[#E6E3DC] mb-4 uppercase">Customer Support</h3>
              <ul className="space-y-2.5 text-[14px] text-[#FFFFFF]/85">
                {Object.entries(SUPPORT_POLICIES).map(([key, info]) => (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => setActivePolicy(key)}
                      className="hover:text-[#FFFFFF] transition-colors text-left"
                    >
                      {info.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media */}
            <div className="md:col-span-3">
              <h3 className="text-[12px] tracking-[0.12em] text-[#E6E3DC] mb-4 uppercase">Social Media</h3>
              <ul className="space-y-2.5 text-[14px] text-[#FFFFFF]/85">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-[#FFFFFF]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#E6E3DC]">
            <p>© 2026 MILKE. All Rights Reserved.</p>
            <p>Static storefront preview · Illustrative product data</p>
          </div>
        </div>
      </footer>

      {/* Support Info Modal */}
      {policy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#1C1B1A]/35 backdrop-blur-[1px] animate-fade-in"
            onClick={() => setActivePolicy(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-[#F3EFE6] border border-[#D6D0C6] p-8 animate-fade-in-up">
            <div className="flex items-start justify-between gap-4 mb-5">
              <h3 id="policy-modal-title" className="font-serif text-3xl font-normal text-[#1C1B1A]">
                {policy.title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close modal"
                className="w-9 h-9 flex items-center justify-center text-[#1C1B1A]/70 hover:text-[#1C1B1A]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="space-y-4 text-[14px] leading-relaxed text-[#1C1B1A]/75">
              {policy.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="mt-7 px-6 py-2.5 text-[12px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
