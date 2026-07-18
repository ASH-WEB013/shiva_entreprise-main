import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Send } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: 'primary' | 'outline';
}

export default function CTASection({
  title = 'Ready to get started?',
  description = 'Get a tailored plan and quote for your project. No obligation.',
  ctaText = 'Contact Us',
  ctaLink = '/request-proposal',
  variant = 'primary',
}: CTASectionProps) {
  const nav = useNavigate();
  const handleClick = () => {
    if (ctaLink.startsWith('/') && !ctaLink.startsWith('tel:') && !ctaLink.startsWith('mailto:')) {
      nav(ctaLink);
    } else {
      window.open(ctaLink, '_self');
    }
  };

  return (
    <section className="border-t border-slate-100 bg-white px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="relative text-center max-w-2xl mx-auto space-y-5">
            <h4 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900">
              {title}
            </h4>
            <p className="text-sm sm:text-base leading-6 text-slate-500 sm:leading-7">
              {description}
            </p>
            <div className="pt-2">
              <button
                onClick={handleClick}
                className={`inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3 text-sm font-extrabold transition ${
                  variant === 'primary'
                    ? 'bg-slate-900 text-white shadow-sm hover:bg-slate-800'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                {ctaText}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
