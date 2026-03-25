
import React from 'react';
import { ArrowRight, Laptop, Share2, Search, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const coreServices = [
  {
    title: 'Digital Marketing',
    desc: 'Full-funnel strategies to acquire and retain customers.',
    icon: <Share2 className="w-6 h-6" />,
    color: 'bg-blue-500'
  },
  {
    title: 'Web & App Dev',
    desc: 'Scalable solutions built with modern technology.',
    icon: <Laptop className="w-6 h-6" />,
    color: 'bg-brand-500'
  },
  {
    title: 'SEO & SEM',
    desc: 'Dominate search results and drive organic growth.',
    icon: <Search className="w-6 h-6" />,
    color: 'bg-accent-red'
  },
  {
    title: 'Social Media',
    desc: 'Building communities around your unique brand story.',
    icon: <Smartphone className="w-6 h-6" />,
    color: 'bg-purple-500'
  }
];

const HomeServicesTeaser: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-brand-500 uppercase tracking-widest mb-4">Core Expertise</p>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Comprehensive <span className="text-brand-500">Solutions</span> for Modern Brands
            </h2>
          </div>
          <Link to="/services" className="px-8 py-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-brand-600 transition-all flex items-center shadow-lg">
            All Services <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreServices.map((s, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-brand-200 hover:bg-white hover:shadow-2xl transition-all duration-300 group">
              <div className={`w-14 h-14 rounded-2xl ${s.color} text-white flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 uppercase tracking-tight">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {s.desc}
              </p>
              <Link to="/services" className="text-brand-500 font-bold text-sm flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServicesTeaser;
