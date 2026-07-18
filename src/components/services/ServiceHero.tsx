import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  tagline?: string;
  ctaLabel?: string;
  ctaLink?: string;
}

export default function ServiceHero({
  title,
  subtitle,
  image,
  tagline = "SHIVA ENTERPRISES",
  ctaLabel = "Request a Proposal",
  ctaLink = "/request-proposal",
}: ServiceHeroProps) {
  const [imageOk, setImageOk] = useState(Boolean(image));

  return (
    <section className="relative overflow-hidden border-b border-slate-200">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {image && imageOk && (
          <motion.img
            src={image}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            onError={() => setImageOk(false)}
            className="h-full w-full object-cover" style={{ objectPosition: "50% 20%" }}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:py-20 xl:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-amber-700">
            {tagline}
          </div>
          <h1 className="mt-4 sm:mt-5 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black leading-[0.95] tracking-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-base leading-6 text-zinc-200 md:leading-7">
              {subtitle}
            </p>
          )}
          <div className="mt-6 flex flex-col items-start gap-4">
            <Link
              to={ctaLink}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-amber-400 group"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <Link
            to="/services"
            className="flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-medium text-slate-700 shadow-md transition hover:bg-slate-50 hover:border-slate-300"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
