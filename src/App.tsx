import React, { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  Bus, Globe, Shield, CreditCard, Play,
  MapPin, Layers, ArrowRight, ArrowUp,
  ChevronLeft, ChevronRight
} from "lucide-react";

import ThreeDCard from "./components/ThreeDCard";
import ServicesGrid from "./components/ServicesGrid";
import BusSimulator from "./components/BusSimulator";
import IDCardPrinter from "./components/IDCardPrinter";
import InsuranceCalculator from "./components/InsuranceCalculator";
import SiteHeader from "./components/SiteHeader";

import image1 from "./assets/carousal/1.jpg";
import bus2 from "./assets/carousal/bus2.jpg";
import girl3 from "./assets/carousal/girl3.jpg";
import camera4 from "./assets/carousal/camera4.jpeg";

const heroIdCard = image1;
const heroBus = bus2;
// Rotating hero slides
type HeroAction = { type: "scroll"; id: string } | { type: "route"; to: string };

interface HeroSlide {
  image: string;
  layout: "cover" | "split";
  title: string;
  description: string;
  primaryCta: { label: string; action: HeroAction };
  secondaryCta: { label: string; action: HeroAction };
  highlights: string[];
}

const heroSlides: HeroSlide[] = [
  {
    image: heroBus,
    layout: "cover",
    title: "Trusted Technology for the Safety & Security of Children.",
    description:
      "Give every parent peace of mind with intelligent school bus tracking. Live GPS routes, in-bus cameras, and instant alerts keep children safe from the first stop to the final drop, backed by technology schools can rely on every single day.",
      primaryCta: { label: "Explore Live Demo", action: { type: "scroll", id: "demo" } },
    secondaryCta: { label: "View Smart Solutions", action: { type: "scroll", id: "services" } },
    highlights: [
      "Live GPS Bus Tracking",
      "In-Bus Camera Monitoring",
      "Real-Time Parent Alerts",
      "Route & Speed Safety",
      "Boarding Notifications",
    ],
  },
  {
    image: girl3,
    layout: "cover",
    title: "Modern School Website for Better Learning.",
    description:
      "Showcasing your institution's values while engaging students, parents, and prospective families.",
    primaryCta: { label: "Explore Live Demo", action: { type: "scroll", id: "demo" } },
    secondaryCta: { label: "View Smart Solutions", action: { type: "scroll", id: "services" } },
    highlights: [
      "Smart Attendance",
      "Online Fee Management",
      "Student & Parent Portal",
      "Real-Time Analytics",
    ],
  },
  {
    image: camera4,
    layout: "cover",
    title: "Advanced Security for Today's Digital World",
    description:
      "Create a safer, smarter environment with integrated security and identity solutions designed for organizations of every size. Simplify operations, strengthen access control, and gain real-time visibility with technology built for modern security challenges.",
    primaryCta: { label: "Explore Live Demo", action: { type: "scroll", id: "demo" } },
    secondaryCta: { label: "View Smart Solutions", action: { type: "scroll", id: "services" } },
    highlights: [
      "Digital Operations",
      "Access Control",
      "Campus Insights",
      "Secure Identity",
      "Smart Analytics",
    ],
  },
  {
    image: heroIdCard,
    layout: "cover",
    title: "Smart Campus Solutions for Modern Educational Institutions.",
    description:
      "Digitize student identity, attendance, fee management, access control, and campus operations with one powerful platform built for schools, colleges, and universities.",
    primaryCta: { label: "Explore Live Demo", action: { type: "scroll", id: "demo" } },
    secondaryCta: { label: "View Smart Solutions", action: { type: "scroll", id: "services" } },
    highlights: [
      "Smart ID Card Management",
      "Attendance & Fee Tracking",
      "Student & Parent Portal",
      "Real-Time Campus Analytics",
    ],
  },
];
function CoverLayout({ slide, isActive }: { slide: HeroSlide; isActive: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full bg-slate-950">
      {/* 
        Note: Since this is a Vite + React project, standard <img> is used with optimized attributes 
        (loading="lazy" / fetchPriority, decoding="async", aspect-ratio) to prevent layout shifts 
        and mimic Next.js Image optimizations.
      */}
      <img
        src={slide.image}
        alt=""
        aria-hidden="true"
        loading={isActive ? "eager" : "lazy"}
        fetchPriority={isActive ? "high" : "low"}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-85 transition-opacity duration-1000"
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 w-full h-full bg-slate-950/50" />
    </div>
  );
}

function FadeIn({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.21, 1.02, 0.43, 1.01] }}
    >
      {children}
    </motion.div>
  );
}

interface HeroContentBlockProps {
  slide: HeroSlide;
  onAction: (action: HeroAction) => void;
}

function HeroContentBlock({
  slide,
  onAction,
}: HeroContentBlockProps) {
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left w-full select-none">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-6 font-black leading-tight tracking-tight text-white drop-shadow-md text-3xl md:text-5xl lg:text-6xl text-center md:text-left max-w-xl md:max-w-2xl lg:max-w-3xl line-clamp-3 text-[clamp(1.875rem,4.5vw,3.75rem)]"
      >
        {slide.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-5 max-w-md md:max-w-xl lg:max-w-2xl leading-relaxed text-white/90 text-base md:text-lg text-center md:text-left line-clamp-3"
      >
        {slide.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-8 flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full md:w-auto"
      >
        <button
          onClick={() => onAction(slide.primaryCta.action)}
          className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-2xl bg-amber-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-amber-400 hover:-translate-y-0.5"
        >
          <Play className="h-4 w-4 fill-white" />
          {slide.primaryCta.label}
        </button>
        <button
          onClick={() => onAction(slide.secondaryCta.action)}
          className="inline-flex w-full md:w-auto items-center justify-center rounded-2xl border border-white/50 bg-white/15 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/25 hover:-translate-y-0.5"
        >
          {slide.secondaryCta.label}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-2"
      >
        {slide.highlights.map((highlight, idx) => (
          <motion.span
            key={highlight}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.6 + idx * 0.08 }}
            className="rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs text-white backdrop-blur-sm sm:text-sm"
          >
            {highlight}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

export default function App() {
  const [activeImage, setActiveImage] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeDemo, setActiveDemo] = useState<"bus" | "printer">("bus");
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToPrevImage = () => {
    setActiveImage((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    );
  };

  const goToNextImage = () => {
    setActiveImage((current) => (current + 1) % heroSlides.length);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  // Keyboard navigation for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPrevImage();
      } else if (e.key === "ArrowRight") {
        goToNextImage();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!location.hash) return;

    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      window.setTimeout(() => target.scrollIntoView(), 80);
    }
  }, [location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroAction = (action: HeroAction) => {
    if (action.type === "route") {
      navigate(action.to);
    } else if (action.type === "scroll") {
      scrollToSection(action.id);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-amber-300 selection:text-slate-900 overflow-x-hidden pt-0">


      <SiteHeader />

      {/* Hero Section Redesigned: Full screen h-[100dvh] min-h-[100dvh] w-full for all viewports */}
      <section className="relative overflow-hidden w-full h-[100dvh] min-h-[100dvh] flex flex-col justify-center">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 w-full h-full"
          >
            <CoverLayout slide={heroSlides[activeImage]} isActive={true} />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto flex flex-1 w-full max-w-7xl flex-col justify-center items-center md:items-start px-4 py-20 sm:px-6 lg:px-8">
          <div className="w-full max-w-xl md:max-w-2xl lg:max-w-3xl flex flex-col items-center md:items-start">
            <HeroContentBlock
              slide={heroSlides[activeImage]}
              onAction={handleHeroAction}
            />
          </div>
        </div>

        {/* Vertically centered navigation arrows (reduced size on mobile) */}
        <button
          onClick={goToPrevImage}
          aria-label="Previous slide"
          className="absolute left-3 md:left-5 top-1/2 z-20 flex h-8 w-8 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-all hover:bg-white/30 hover:shadow-lg"
        >
          <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" />
        </button>
        <button
          onClick={goToNextImage}
          aria-label="Next slide"
          className="absolute right-3 md:right-5 top-1/2 z-20 flex h-8 w-8 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-all hover:bg-white/30 hover:shadow-lg"
        >
          <ChevronRight className="h-4 w-4 md:h-6 md:w-6" />
        </button>

        {/* Slider dots centered at the bottom of the section for all devices (including desktop) */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeImage ? "w-6 bg-amber-500" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>
      {/* About Section */}
      <FadeIn>
        <section id="about" className="px-4 py-16 bg-white border-t border-slate-200 md:px-8 md:py-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 gap-8 items-center lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-amber-700 text-[10px] font-medium tracking-[0.12em] uppercase">
                About Shiva Enterprises
              </div>
              <h3 className="mt-5 text-2xl md:text-3xl font-bold leading-snug tracking-tight text-slate-900">
                Practical digital systems for schools, transport operators, and growing teams.
              </h3>
              <p className="mt-4 max-w-xl text-sm text-slate-600 leading-7">
                We combine reliable software, transport technology, and smart operations support to help institutions stay safer, more connected, and easier to manage.
              </p>
              <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-700 transition hover:text-amber-600 group">
                Learn more about our approach
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8">
              <p className="text-sm text-slate-600 leading-7">
                From custom websites and school platforms to GPS tracking and digital ID card solutions, our work is designed to be simple to use and practical to deploy.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Services Section */}
      <FadeIn>
        <section id="services" className="px-4 py-16 bg-slate-50/50 border-t border-slate-200 md:px-8 md:py-20">
          <div className="max-w-7xl mx-auto">
            <ServicesGrid />
          </div>
        </section>
      </FadeIn>

      {/* Demo Section */}
      <FadeIn>
        <section id="demo" className="px-4 py-16 bg-slate-50 border-t border-slate-200 md:px-8 md:py-20">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-amber-700 text-[10px] font-medium tracking-[0.12em] uppercase">
              Interactive Demos
            </div>
            <h3 className="mt-5 text-2xl md:text-3xl font-bold leading-snug tracking-tight text-slate-900 text-center">
              Try our digital products in real-time.
            </h3>
            <p className="mt-4 max-w-xl text-sm text-slate-600 leading-7 text-center">
              Interact with our live simulations below to see how our systems simplify daily operations.
            </p>

            <div className="mt-10 flex justify-center">
              <div className="inline-flex rounded-2xl bg-slate-100 p-1.5 border border-slate-200">
                <button
                  onClick={() => setActiveDemo("bus")}
                  className={`rounded-xl px-5 py-2.5 text-xs font-semibold transition-all ${
                    activeDemo === "bus"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Smart School Bus Tracker
                </button>
                <button
                  onClick={() => setActiveDemo("printer")}
                  className={`rounded-xl px-5 py-2.5 text-xs font-semibold transition-all ${
                    activeDemo === "printer"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  PVC ID Card Maker
                </button>
              </div>
            </div>

            <div className="w-full mt-10">
              <AnimatePresence mode="wait">
                {activeDemo === "bus" ? (
                  <motion.div
                    key="bus"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <BusSimulator />
                  </motion.div>
                ) : (
                  <motion.div
                    key="printer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <IDCardPrinter />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-700">
              Get In Touch
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900 px-4">
              Ready to get started?
            </h3>
            <p className="mx-auto max-w-2xl text-sm leading-6 text-slate-600 px-4">
              Reach out to our team in Kalaburagi for a custom proposal, or visit our contact page for direct details.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-amber-400 hover:text-amber-700"
              >
                <MapPin className="w-4 h-4 text-amber-600" />
                View Contact Details
              </Link>
              <Link
                to="/request-proposal"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 hover:shadow-xl"
              >
                Request a Custom Proposal
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <footer className="bg-slate-50 border-t border-slate-200 py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] font-mono text-slate-500">
              <Link to="/about" className="transition hover:text-amber-700">About</Link>
              <Link to="/services" className="transition hover:text-amber-700">Solutions</Link>
              <Link to="/pricing" className="transition hover:text-amber-700">Pricing</Link>
              <Link to="/contact" className="transition hover:text-amber-700">Contact</Link>
              <Link to="/request-proposal" className="transition hover:text-amber-700">Request Proposal</Link>
              <a href="http://shivaenterprises.net.in" target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-700">Portal</a>
              <span>© 2026 SHIVA ENTERPRISES. All Rights Reserved.</span>
            </div>

          </div>
        </footer>
      </FadeIn>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition hover:bg-slate-800 hover:shadow-xl"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}