import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ArrowRight, Clock, Navigation } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Us — Shiva Enterprises';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Get in touch with Shiva Enterprises. We are based in Kalaburagi, serving schools, colleges, and businesses across the region.');
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pt-[var(--header-h)]">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b border-slate-200">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:22px_22px] opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
          <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 lg:py-20">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-700">
                <MapPin className="h-3.5 w-3.5" />
                Get In Touch
              </div>
              <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
                We'd love to hear from you
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-600 md:text-base md:leading-7">
                Whether you need a new school portal, fleet tracking, or a professional website, our team in Kalaburagi is ready to help you build the right solution.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 bg-white md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition hover:border-amber-300">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-slate-900">Corporate Office</h3>
                <p className="mt-2 text-xs sm:text-sm leading-6 text-slate-600">
                  Plot No. 4, Behind Central Bus Stand,<br />
                  CIB Colony, KALABURAGI - 585 103,<br />
                  Karnataka, India
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  Mon – Sat: 9:00 AM – 6:00 PM
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition hover:border-amber-300">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-slate-900">Call Us</h3>
                <div className="mt-2 space-y-2 text-xs sm:text-sm text-slate-600">
                  <a href="tel:7349018613" className="block hover:text-amber-700 transition">+91 7349018613</a>
                  <a href="tel:9632325991" className="block hover:text-amber-700 transition">+91 9632325991</a>
                  <a href="tel:9916871111" className="block hover:text-amber-700 transition">+91 9916871111</a>
                </div>
                <p className="mt-3 text-xs text-slate-500">Available during business hours</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition hover:border-amber-300">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-slate-900">Email Us</h3>
                <div className="mt-2 space-y-2 text-xs sm:text-sm text-slate-600">
                  <a href="mailto:info@shivaenterprises.net.in" className="block hover:text-amber-700 transition">info@shivaenterprises.net.in</a>
                </div>
                <p className="mt-3 text-xs text-slate-500">We typically reply within 24 hours</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition hover:border-amber-300 sm:col-span-2 lg:col-span-3">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-slate-900">Our Website</h3>
                <div className="mt-2">
                  <a
                    href="http://shivaenterprises.net.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 transition text-sm sm:text-base"
                  >
                    shivaenterprises.net.in
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-600">
                  Visit our corporate portal for case studies, testimonials, and portfolio samples.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 md:p-8 shadow-sm">
              <div className="mb-6 flex flex-col items-center gap-2 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <Navigation className="h-5 w-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Find Us</h3>
                <p className="max-w-md text-xs sm:text-sm text-slate-500">
                  Plot No. 4, Behind Central Bus Stand, CIB Colony, KALABURAGI - 585 103, Karnataka, India
                </p>
              </div>
              <div className="flex justify-center">
                <div className="w-full max-w-[600px] h-[320px] sm:h-[450px] rounded-2xl border border-slate-200 bg-white p-2.5 shadow-md transition hover:shadow-lg">
                  <div className="w-full h-full overflow-hidden rounded-xl">
                     <iframe
                       title="Shiva Enterprises Location"
                       src="https://maps.google.com/maps?q=17.325195,76.8157049&z=16&ie=UTF8&iwloc=&output=embed"
                       className="w-full h-full"
                       style={{ height: '100%', minHeight: '100%' }}
                       allowFullScreen
                       loading="lazy"
                       referrerPolicy="no-referrer-when-downgrade"
                     />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 md:p-8">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">Service Regions</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                We provide on-site deployment and support to schools, colleges, and businesses across:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Kalaburagi (Gulbarga)', 'Bidar', 'Yadgir', 'Raichur', 'Sedam', 'Chittapur', 'Afzalpur', 'Shahapur', 'Wadi', 'Jevargi'].map((city) => (
                  <span key={city} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700">
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/request-proposal"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-8 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-800"
              >
                Request a Custom Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
