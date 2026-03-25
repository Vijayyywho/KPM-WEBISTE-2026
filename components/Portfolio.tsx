
import React from 'react';
import { PortfolioItem } from '../types.ts';
import { Instagram } from 'lucide-react';

const projects: PortfolioItem[] = [
  {
    id: '1',
    title: 'The Fern Hotels',
    category: 'Hospitality Marketing',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Mayfair Real Estate',
    category: 'Lead Generation',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-2a42920870f4?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Zomato Campaign',
    category: 'Food Delivery Ads',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
  },
  // {
  //   id: '4',
  //   title: 'Burger King Promo',
  //   category: 'Social Media Creative',
  //   imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800',
  // },
  {
    id: '5',
    title: 'PCPL Developers',
    category: 'Website & SEO',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '6',
    title: 'Urban Coffee',
    category: 'Brand Identity',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-slate-900 text-white scroll-mt-28 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <p className="text-base font-bold text-brand-500 tracking-wide uppercase mb-2">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">Glimpse Of <span className="text-brand-500">Our Work</span></h2>
          </div>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hidden md:flex items-center text-white bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full font-bold hover:shadow-lg transition-all">
            <Instagram className="w-5 h-5 mr-2" /> Follow on Instagram
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group relative rounded-xl overflow-hidden shadow-lg bg-slate-800 border border-slate-700 hover:border-brand-500 transition-all">
              <div className="aspect-w-1 aspect-h-1 overflow-hidden">
                <img src={project.imageUrl} alt={`${project.title} - ${project.category} executed by KPM Digital Solutions SEO Agency in India`} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700" loading="lazy" decoding="async" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-400 text-sm font-bold uppercase mb-1">{project.category}</span>
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
