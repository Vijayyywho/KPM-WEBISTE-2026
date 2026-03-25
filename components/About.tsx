
import React from 'react';
import { Target, Eye, Users, Building2 } from 'lucide-react';
import FAQ from './FAQ.tsx';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* About Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
            ABOUT <span className="text-brand-500">US!</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-brand-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
              850+ Brands Incl. Zomato & PCPL
            </div>
            <div className="bg-slate-800 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
              Offices: Palghar | Mumbai | Goa
            </div>
          </div>

          <p className="max-w-3xl mx-auto text-slate-600 text-lg leading-relaxed">
            At <span className="font-bold text-brand-600">KPM Digital Solutions</span>, we are dedicated to propelling your business forward in the ever-evolving digital landscape. Our team of seasoned digital marketing experts brings a wealth of knowledge and a passion for innovation to every project we undertake. We believe in creating tailored digital strategies that not only meet but exceed our clients' expectations.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

          {/* Mission */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-brand-500 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Target size={120} className="text-brand-500" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-black text-brand-500 mb-4 flex items-center">
                <Target className="mr-3" /> OUR MISSION
              </h3>
              <p className="text-slate-600 leading-relaxed text-left">
                Our mission is to connect brands with their audience through innovative digital marketing strategies. We aim to empower businesses by enhancing their online presence and driving meaningful engagement. We strive to deliver exceptional results that contribute to our clients' long-term success.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-accent-red relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Eye size={120} className="text-accent-red" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-black text-accent-red mb-4 flex items-center">
                <Eye className="mr-3" /> OUR VISION
              </h3>
              <p className="text-slate-600 leading-relaxed text-left">
                To be a global leader in digital marketing solutions, recognized for our creativity, innovation, and customer-centric approach. We envision a world where every business, regardless of size, can leverage the power of digital marketing to achieve their goals.
              </p>
            </div>
          </div>

        </div>

        {/* Office Image/Visual */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-2xl relative h-80">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600"
            alt="Digital marketing agency consultants at KPM Digital Solutions strategizing ROI focused marketing plans"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-brand-900/60 flex items-center justify-center">
            <div className="text-center text-white">
              <Building2 className="w-16 h-16 mx-auto mb-4 opacity-80" />
              <h3 className="text-2xl font-bold">Visit Our Offices</h3>
              <p className="mt-2">Palghar • Mumbai • Goa</p>
            </div>
          </div>
        </div>

      </div>

      {/* FAQ Section Integrated Here */}
      <FAQ />
    </section>
  );
};

export default About;
