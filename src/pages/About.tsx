import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Cpu, MapPin, Shield, Users } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';

const strengths = [
  'School and college management systems built for daily administration',
  'GPS bus tracking, CCTV support, and parent-facing transport visibility',
  'Business websites and e-commerce experiences with practical workflows',
  'PVC ID card, communication, and operational support for institutions',
];

const values = [
  { icon: Shield, title: 'Reliable First', copy: 'We focus on systems that are stable, understandable, and easy for teams to adopt.' },
  { icon: Users, title: 'People-Centered', copy: 'Every feature is shaped around administrators, staff, parents, students, and operators.' },
  { icon: Cpu, title: 'Smart Operations', copy: 'Our work combines software, automation, and field-ready technology for real use cases.' },
];

export default function About() {
  useEffect(() => {
    document.title = 'About - Shiva Enterprises';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'About Shiva Enterprises - Software and smart technology solutions for schools, transport operators, and growing businesses.');
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-amber-300 selection:text-slate-900 pt-[var(--header-h)]">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b border-slate-200 px-4 py-12 md:px-8 lg:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:22px_22px] opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />

          <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] sm:tracking-[0.22em] text-amber-700">
                <Building2 className="h-3.5 w-3.5" />
                About Shiva Enterprises
              </div>
              <h1 className="mt-4 sm:mt-6 max-w-4xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black leading-tight tracking-tight text-slate-900">
                Practical technology for safer schools, smarter transport, and growing businesses.
              </h1>
              <p className="mt-4 sm:mt-5 max-w-3xl text-xs sm:text-sm leading-7 text-slate-600 md:text-base md:leading-8">
                Shiva Enterprises builds digital systems that make everyday operations easier to manage. From school platforms and bus tracking to professional websites and ID card solutions, our work is designed to be useful, reliable, and simple for teams to run.
              </p>
              <div className="mt-5 sm:mt-6 flex flex-col gap-2.5 sm:gap-3">
                <Link to="/#services" className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-slate-800">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300">
                  Contact Team
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4 border-b border-slate-200 pb-4 sm:pb-5">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">Based in Kalaburagi, serving regional institutions</h2>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-6 text-slate-600">
                    We support schools, colleges, transport operators, and local businesses across Kalaburagi and nearby regions with deployable digital solutions.
                  </p>
                </div>
              </div>

              <div className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
                {strengths.map((item) => (
                  <div key={item} className="flex gap-2.5 sm:gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600" />
                    <p className="text-xs sm:text-sm leading-6 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-10 bg-white md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-amber-700">
                Our Approach
              </div>
              <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-900 md:text-4xl">
                Clear systems, thoughtful support, and technology that fits the work.
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.map(({ icon: Icon, title, copy }) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
