
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CtaStrip: React.FC = () => {
  return (
    <section className="py-16 bg-brand-500 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
          Ready to Skyrocket Your Business?
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          Join 850+ brands that have trusted KPM Digital Solutions for their growth. Let's create something amazing together.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center px-8 py-4 bg-white text-brand-600 font-bold rounded-full shadow-xl hover:bg-slate-50 transition-colors transform hover:-translate-y-1"
        >
          Get Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

export default CtaStrip;
