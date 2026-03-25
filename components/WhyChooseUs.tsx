import React from 'react';
import { Award, Layers, UserCheck, Smile, Lightbulb } from 'lucide-react';

export interface FeatureItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

const features: FeatureItem[] = [
  {
    title: "Proven Track Record",
    desc: "With over 850+ satisfied clients both domestically and globally, our results speak for themselves.",
    icon: <Award className="w-8 h-8" />,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Comprehensive Services",
    desc: "From website development to search marketing, we offer a full spectrum of digital marketing services.",
    icon: <Layers className="w-8 h-8" />,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Expert Team",
    desc: "Our team consists of skilled professionals with extensive experience in various aspects of digital marketing.",
    icon: <UserCheck className="w-8 h-8" />,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Client-Centric Approach",
    desc: "We prioritize understanding our clients' unique needs and tailoring our services to meet those needs.",
    icon: <Smile className="w-8 h-8" />,
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    title: "Innovative Solutions",
    desc: "We stay ahead of the curve by continuously adopting the latest industry trends and technologies.",
    icon: <Lightbulb className="w-8 h-8" />,
    color: "bg-red-100 text-red-600"
  }
];

const clientLogos = [
  "Zomato", "The Fern", "PCPL", "Mr. Idli", "Bubble Bee", "HopUp", "Oswal", "Mahavir Garden"
];

interface WhyChooseUsProps {
  customFeatures?: FeatureItem[];
  title?: React.ReactNode;
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  customFeatures,
  title = <>What Sets <span className="text-brand-500">Us Apart?</span></>
}) => {
  const displayFeatures = customFeatures || features;

  return (
    <section id="why-us" className="py-20 bg-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            {title}
          </h2>
          <div className="w-20 h-1.5 bg-accent-red mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {displayFeatures.map((feature, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
              <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}

          {/* Visual card filler */}
          <div className="p-6 rounded-2xl bg-brand-500 text-white flex flex-col items-center justify-center text-center shadow-lg transform md:scale-105">
            <h3 className="text-3xl font-black mb-2">800+</h3>
            <p className="font-bold text-xl mb-4">Happy Clients</p>
            <p className="text-brand-100 text-sm">Join the list of successful brands growing with us.</p>
          </div>
        </div>

        {/* Clients Section */}
        <div className="bg-slate-50 rounded-3xl p-10 text-center border border-slate-100">
          <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-8">
            Trusted by Over <span className="text-brand-500">800+ Clients</span> WORLDWIDE
          </h3>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70">
            {clientLogos.map((client, i) => (
              <div key={i} className="px-6 py-3 bg-white rounded-full shadow-sm font-bold text-slate-600 border border-slate-200">
                {client}
              </div>
            ))}
            <div className="px-6 py-3 bg-brand-100 text-brand-700 rounded-full font-bold">
              & MANY MORE...
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;