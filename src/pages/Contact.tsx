import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Contact — MILKE';
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
      {/* Left Info */}
      <div className="lg:col-span-5">
        <p className="text-[12px] tracking-[0.12em] text-[#6B6762] mb-3">
          Connect With Us
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C1B1A] leading-tight">
          We would love to hear from you.
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-[#1C1B1A]/75">
          For questions about our collection, brand collaborations, or retail inquiries, send us a quiet note below.
        </p>

        <div className="mt-10 space-y-6 border-t border-[#D6D0C6]/50 pt-8 text-[14px]">
          <div>
            <p className="text-[12px] tracking-[0.08em] text-[#6B6762] mb-1">Email</p>
            <p className="text-[#1C1B1A]">care@milkebeauty.example</p>
          </div>
          <div>
            <p className="text-[12px] tracking-[0.08em] text-[#6B6762] mb-1">Studio Hours</p>
            <p className="text-[#1C1B1A]">Monday – Friday · 10:00 AM to 6:00 PM IST</p>
          </div>
          <div>
            <p className="text-[12px] tracking-[0.08em] text-[#6B6762] mb-1">Note</p>
            <p className="text-[#1C1B1A]/70">
              Placeholder contact details and frontend-only form submission for demonstration.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="lg:col-span-7 bg-[#E9E2D4]/70 p-7 sm:p-10">
        {sent ? (
          <div className="py-12 text-center space-y-4 animate-fade-in">
            <div className="w-11 h-11 mx-auto flex items-center justify-center border border-[#1C1B1A]/30 text-[#1C1B1A]">
              <Check className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-3xl text-[#1C1B1A]">Message received</h2>
            <p className="text-[14px] text-[#1C1B1A]/75 max-w-sm mx-auto leading-relaxed">
              Thank you for writing to MILKE. Because this is a static demonstration storefront, no email was transmitted externally.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-2 px-6 py-2.5 text-[12px] tracking-[0.06em] border border-[#1C1B1A] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#F3EFE6] transition-colors"
            >
              Send Another Note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="block text-[12px] tracking-[0.08em] text-[#1C1B1A]/80 mb-2">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-[#F3EFE6] border border-[#D6D0C6] px-4 py-3 text-[14px] text-[#1C1B1A] placeholder:text-[#6B6762] focus:outline-none focus:border-[#1C1B1A]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[12px] tracking-[0.08em] text-[#1C1B1A]/80 mb-2">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#F3EFE6] border border-[#D6D0C6] px-4 py-3 text-[14px] text-[#1C1B1A] placeholder:text-[#6B6762] focus:outline-none focus:border-[#1C1B1A]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-[12px] tracking-[0.08em] text-[#1C1B1A]/80 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How may we help?"
                className="w-full bg-[#F3EFE6] border border-[#D6D0C6] px-4 py-3 text-[14px] text-[#1C1B1A] placeholder:text-[#6B6762] focus:outline-none focus:border-[#1C1B1A] resize-none"
              />
            </div>

            {error && (
              <p className="text-[13px] text-[#8B3A2B]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-8 py-3.5 text-[13px] tracking-[0.06em] bg-[#1C1B1A] text-[#F3EFE6] hover:bg-[#33312E] transition-colors"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
