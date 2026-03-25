import React from 'react';
import { MessageSquare, FileSearch, Rocket, BarChart3 } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Discovery',
    description: 'We meet to understand your business goals, target audience, and current challenges.',
    icon: <MessageSquare className="w-6 h-6" />,
  },
  {
    id: 2,
    title: 'Strategy',
    description: 'Our team crafts a tailored digital roadmap to achieve your specific KPIs.',
    icon: <FileSearch className="w-6 h-6" />,
  },
  {
    id: 3,
    title: 'Execution',
    description: 'We launch campaigns, design assets, and develop code with precision and creativity.',
    icon: <Rocket className="w-6 h-6" />,
  },
  {
    id: 4,
    title: 'Optimization',
    description: 'Continuous monitoring and data-driven adjustments to maximize ROI.',
    icon: <BarChart3 className="w-6 h-6" />,
  },
];

const Process: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-base font-bold text-brand-500 tracking-widest uppercase mb-2">Workflow</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            How We <span className="text-brand-500">Work</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.id} className="relative z-10 group">
                <div className="bg-slate-900 border-4 border-slate-800 group-hover:border-brand-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300 shadow-xl">
                  <span className="text-brand-500 group-hover:text-white transition-colors duration-300">
                    {step.icon}
                  </span>
                </div>
                <div className="text-center px-4">
                  <div className="inline-block px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-slate-400 mb-3 border border-slate-700">
                    Step 0{step.id}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;