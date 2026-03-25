
import React from 'react';
import { Users, Briefcase, Award, Globe } from 'lucide-react';

const stats = [
  { label: 'Happy Clients', value: '850+', icon: <Users className="w-6 h-6" /> },
  { label: 'Ads Spend', value: '1.09Cr +', icon: <Briefcase className="w-6 h-6" /> },
  { label: 'Shoots Done', value: '1255+', icon: <Award className="w-6 h-6" /> },
  { label: 'Leads Generated', value: '500000+', icon: <Globe className="w-6 h-6" /> },
];

const Stats: React.FC = () => {
  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center mb-4 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
