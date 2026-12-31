import React, { useState } from 'react';
import { Check } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!valid) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="bg-[#E9E2D4] border-t border-[#D6D0C6]/40">
      <div className="mx-auto max-w-[720px] px-5 sm:px-8 py-20 lg:py-24 text-center">
        <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-3">
          Journal &amp; Dispatches
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1B1A] editorial-balance">
          A Little Beauty in Your Inbox.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#1C1B1A]/70 max-w-md mx-auto">
          Be the first to discover new arrivals, beauty inspirations, and exclusive updates from MILKE.
        </p>

        {submitted ? (
          <div className="mt-8 inline-flex items-center gap-2.5 text-[14px] text-[#1C1B1A] border border-[#D6D0C6] bg-[#F3EFE6] px-6 py-3.5 animate-fade-in">
            <Check className="w-4 h-4 text-[#1C1B1A]" strokeWidth={1.5} />
            <span>Thank you for subscribing. This is a frontend-only demonstration signup.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="milke-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="milke-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Your email address"
                className="flex-1 bg-[#F3EFE6] border border-[#D6D0C6] px-4 py-3 text-[14px] text-[#1C1B1A] placeholder:text-[#6B6762] focus:outline-none focus:border-[#1C1B1A] transition-colors"
              />
              <button
                type="submit"
                className="px-7 py-3 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p className="mt-2.5 text-[12px] text-[#8B3A2B] text-left" role="alert">
                {error}
              </p>
            )}
            <p className="mt-3 text-[11px] text-[#6B6762]">
              Demonstration newsletter form — no emails are stored or sent.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
