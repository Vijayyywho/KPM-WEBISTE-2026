
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TestimonialItem } from '../types.ts';

const testimonials: TestimonialItem[] = [
  {
    id: '1',
    name: 'Ramvilas Singh',
    role: 'Green Apple Foods',
    content: "We highly recommend KPM Digital Solutions for their exceptional website development and social media marketing.",
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: '2',
    name: 'Mitesh Shah',
    role: 'Marketing Head, PCPL Developers',
    content: "We've worked with several agencies, but none have delivered leads like KPM. Their real estate expertise is evident in every campaign they run.",
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: '3',
    name: 'Kishan Choudhary',
    role: 'Founder, Choudhary Estate',
    content: "From branding to website development, they handled everything. Our brand identity is now consistent and our customers love the new look.",
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-base font-bold text-brand-500 uppercase tracking-widest mb-2">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">Client <span className="text-brand-500">Stories</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 relative hover:-translate-y-2 transition-transform">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-100" />
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
              </div>
              <p className="text-slate-600 mb-8 leading-relaxed">"{item.content}"</p>
              <div className="flex items-center mt-auto border-t border-slate-50 pt-6">
                {/* <img src={item.avatarUrl} alt={item.name} className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white" /> */}
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                  {/* <p className="text-brand-500 text-xs font-semibold">{item.role}</p> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
