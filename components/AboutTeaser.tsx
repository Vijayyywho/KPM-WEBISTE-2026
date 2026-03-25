
import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Img from "../about.webp"

const AboutTeaser: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src={Img}
                alt="KPM Digital Solutions team collaborating on highly targeted performance marketing campaigns for real estate clients in Mumbai"
                className="w-full h-[500px] object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-4xl font-black">6+</p>
                <p className="text-sm font-bold uppercase tracking-wider">Years of Innovation</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <p className="text-sm font-bold text-brand-500 uppercase tracking-widest mb-4">Who We Are</p>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              We Are <span className="text-brand-500">Digital Alchemists</span> Turning Ideas Into Gold.
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              KPM Digital Solutions is more than just a marketing agency. We are your strategic growth partners, blending data-driven insights with creative excellence to help your brand dominate the digital space.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Expert Real Estate & F&B Strategists',
                'Cutting-edge AI Integration Specialists',
                'Result-Oriented Performance Marketing',
                'Award-Winning Content Creation Team'
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700 font-semibold">
                  <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link to="/about" className="inline-flex items-center text-brand-600 font-bold hover:text-brand-700 group transition-colors">
              Learn more about our journey
              <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeaser;
