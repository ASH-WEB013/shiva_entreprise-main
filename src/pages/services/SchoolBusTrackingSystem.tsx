import React, { useEffect } from 'react';
import SiteHeader from '../../components/SiteHeader';
import ServiceHero from '../../components/services/ServiceHero';
import FeaturesSection from '../../components/services/FeaturesSection';
import BenefitsSection from '../../components/services/BenefitsSection';
import CTASection from '../../components/services/CTASection';
import { Gauge, Bell, Camera } from 'lucide-react';

export default function SchoolBusTrackingSystem() {
  useEffect(() => {
    document.title = 'School Bus Tracking System — Shiva Enterprises';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Real-time school bus tracking with parent notifications and driver safety features.');
  }, []);

  const features = [
    { title: 'Real-Time Tracking', description: 'GPS telemetry and route replay', icon: Gauge },
    { title: 'Notifications', description: 'Arrival and delay alerts for parents', icon: Bell },
    { title: 'Safety', description: 'CCTV and driver verification', icon: Camera },
  ];
  const benefits = [
    { title: 'Student Safety', description: 'Increase student safety and parent trust' },
    { title: 'Efficiency', description: 'Reduce route inefficiencies' },
    { title: 'Fleet Insights', description: 'Actionable fleet insights' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-[var(--header-h)]">
      <SiteHeader />
      <ServiceHero title="School Bus Tracking System" subtitle="Live GPS tracking, alerts, and safety integrations." />
      <FeaturesSection features={features} />
      <BenefitsSection benefits={benefits} />
      <CTASection ctaText="Request Tracking Demo" />
    </div>
  );
}
