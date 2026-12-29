import React, { useState } from 'react';
import { CheckCircle2, Mail, Send, AlertCircle } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Newsletter: React.FC = () => {
  const { subscribeNewsletter } = useShop();
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{
    status: 'success' | 'duplicate' | 'invalid';
    message: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setFeedback(res);
    if (res.status === 'success') {
      setEmail('');
    }
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#7357FF] p-8 sm:p-12 text-center text-white shadow-xl">
          <div className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-[#78DCC2]/35 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#FFD84D]/35 blur-2xl" />

          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
              <Mail className="h-6 w-6 text-[#FFD84D]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Get Fresh Drops & Secret Perks
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Join our local demo newsletter list to unlock simulated promo code <strong className="text-[#FFD84D]">WELCOME15</strong> — zero spam, zero external emails sent.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder="you@example.com"
                aria-label="Email address"
                className="flex-1 rounded-full bg-white px-5 py-3.5 text-sm font-medium text-[#25243A] placeholder:text-[#77758A] outline-none ring-2 ring-transparent focus:ring-[#FFD84D]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#22223B] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#313154] active:scale-[0.98] transition-all cursor-pointer shrink-0"
              >
                Subscribe
                <Send className="h-4 w-4" />
              </button>
            </form>

            {feedback && (
              <div
                className={`mt-4 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold ${
                  feedback.status === 'success'
                    ? 'bg-[#78DCC2] text-[#143931]'
                    : feedback.status === 'duplicate'
                    ? 'bg-[#FFD84D] text-[#22223B]'
                    : 'bg-[#FF789A] text-white'
                }`}
              >
                {feedback.status === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
