
import React, { useState, useEffect } from 'react';
import { Share2, Globe, PenTool, Camera, TrendingUp, Brain, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types.ts';
import { Link } from 'react-router-dom';

const services: ServiceItem[] = [
  {
    id: '01',

    title: 'AI Solutions',
    description: 'Custom AI integration, automated chatbots, and predictive analytics to future-proof your business.',
    longDescription: 'AI is no longer the future—it is the present. We help businesses integrate intelligent automation to save time and increase accuracy. From custom LLM tools to automated customer support, we keep you ahead.',
    features: [
      'Custom GPT/LLM Integration',
      'AI-Powered Chatbots for Sales',
      'Predictive Lead Scoring',
      'Automated Content Generation Tools',
      'AI Workflow Automation (Zapier/Make)'
    ],
    icon: <Brain className="w-8 h-8" />,
  },
  {
    id: '02',
    title: 'Social Media Marketing',
    description: 'Strategic content and community management to build your brand voice and engage your audience effectively.',
    longDescription: 'Our Social Media Marketing service goes beyond just posting. We build thriving communities around your brand. We analyze trends, competitor moves, and audience behavior to create a voice that resonates and converts.',
    features: [
      'Daily Content Scheduling & Posting',
      'Community Management & Engagement',
      'Influencer Collaboration Strategies',
      'Paid Social Ad Campaigns (Meta, LinkedIn)',
      'Monthly Analytics & Performance Reports'
    ],
    icon: <Share2 className="w-8 h-8" />,

  },
  {
    id: '03',
    title: 'Website Development',
    description: 'Custom, responsive, and high-performance websites that convert visitors into loyal customers.',
    longDescription: 'We build digital storefronts that are as functional as they are beautiful. Using the latest technologies like React and Tailwind CSS, we ensure your site is lightning-fast, mobile-first, and SEO-optimized from day one.',
    features: [
      'Custom UI/UX Design',
      'E-commerce Solutions (Shopify, WooCommerce)',
      'Progressive Web Apps (PWA)',
      'Speed & Core Web Vitals Optimization',
      'Ongoing Maintenance & Security'
    ],
    icon: <Globe className="w-8 h-8" />,

  },
  {
    id: '04',
    title: 'Photography Videography',
    description: 'High-quality visual content creation to showcase your products and services in the best light.',
    longDescription: 'In a visual world, quality is non-negotiable. We provide professional shoot services specifically tailored for Real Estate and F&B brands. Capturing the "vibe" is what we do best.',
    features: [
      'Professional Product Photography',
      'Architectural & Real Estate Shoots',
      'Cinematic Brand Reels & Shorts',
      'Event Coverage & Interviews',
      'High-end Post-Production & Grading'
    ],
    icon: <Camera className="w-8 h-8" />,
  },
  {
    id: '05',
    title: 'Performance Marketing',
    description: 'Data-driven paid advertising campaigns (PPC, Meta Ads) designed to maximize your ROI.',
    longDescription: 'Stop guessing and start growing. Our performance marketing unit focuses on hard metrics: leads, sales, and ROI. We use advanced tracking and A/B testing to ensure every rupee of your budget works harder.',
    features: [
      'Google Search & Display Ads',
      'Conversion Rate Optimization (CRO)',
      'Retargeting & Remarketing Funnels',
      'Lead Magnet Creation',
      'Advanced Pixel & API Tracking'
    ],
    icon: <TrendingUp className="w-8 h-8" />,
  },
  {
    id: '06',
    title: 'Graphic Design',
    description: 'Creative visual solutions including logos, branding, and marketing materials that make you stand out.',
    longDescription: 'Design is the silent ambassador of your brand. Our creative team crafts visual identities that tell a story. From modern logos to comprehensive brand guidelines, we ensure consistency across every touchpoint.',
    features: [
      'Logo & Brand Identity Design',
      'Marketing Collateral (Brochures, Flyers)',
      'Social Media Creative Packs',
      'Infographics & Data Visualization',
      'Packaging & Print Design'
    ],
    icon: <PenTool className="w-8 h-8" />,


  },
];

export interface ServicesProps {
  customServices?: ServiceItem[];
  title?: React.ReactNode;
  subtitle?: string;
}

const Services: React.FC<ServicesProps> = ({
  customServices,
  title = <><span className="text-brand-500">WHAT WE DO ?</span> <br />To Help Our Clients</>,
  subtitle = "Click on any service to learn more details"
}) => {
  const displayServices = customServices || services;
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedService]);

  const closeModal = () => setSelectedService(null);

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden scroll-mt-28">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#00ADEF 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            {title}
          </h2>
          <div className="w-24 h-1.5 bg-brand-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-500 font-medium">{subtitle}</p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="lg:w-1/3 hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&q=80&w=1000"
              alt="Expert media buyers and web developers analyzing ROI metrics for a restaurant marketing agency in Goa"
              className="rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500 object-cover h-[500px] w-full"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayServices.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group relative p-6 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-brand-500/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <div className="absolute top-0 right-0 bg-brand-50 text-brand-600 font-black text-2xl px-4 py-2 rounded-bl-2xl opacity-50 group-hover:opacity-100 transition-opacity">
                  {service.id}.
                </div>
                <div className="w-14 h-14 bg-brand-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-600 transition-colors uppercase">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="inline-flex items-center text-brand-500 text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                  Learn More <ArrowRight className="ml-1 w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity animate-fadeIn"
            onClick={closeModal}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-scaleUp">
            {/* Header */}
            <div className="p-6 sm:p-8 flex justify-between items-start bg-slate-50 border-b border-slate-100">
              <div className="flex items-center">
                <div className="w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center text-white mr-4 shadow-lg">
                  {selectedService.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 uppercase leading-none mb-1">
                    {selectedService.title}
                  </h3>
                  <span className="text-brand-600 text-xs font-bold uppercase tracking-widest">Service Details</span>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              <p className="text-lg text-slate-700 leading-relaxed font-medium mb-8">
                {selectedService.longDescription}
              </p>

              <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4 border-l-4 border-brand-500 pl-3">
                Key Features & Deliverables
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {selectedService.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-slate-600 text-sm font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="bg-brand-50 p-6 rounded-2xl border border-brand-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-slate-900 font-bold">Ready to implement this?</p>
                  <p className="text-slate-500 text-sm">Get a custom quote for your business today.</p>
                </div>
                <Link
                  to="/contact"
                  onClick={closeModal}
                  className="px-6 py-3 bg-brand-500 text-white font-bold rounded-xl shadow-lg hover:bg-brand-600 transition-all flex items-center justify-center w-full sm:w-auto"
                >
                  Get Started <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
