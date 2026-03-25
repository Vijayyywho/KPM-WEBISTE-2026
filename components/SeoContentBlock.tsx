import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface SeoSection {
    heading: string;
    content: React.ReactNode;
}

interface SeoContentBlockProps {
    mainHeading: string;
    introParagraph: string;
    sections: SeoSection[];
    bulletPoints: string[];
}

const SeoContentBlock: React.FC<SeoContentBlockProps> = ({ mainHeading, introParagraph, sections, bulletPoints }) => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Intro Section */}
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight">
                        {mainHeading}
                    </h2>
                    <div className="w-20 h-1.5 bg-brand-500 rounded-full mb-8"></div>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                        {introParagraph}
                    </p>
                </div>

                {/* Main Content Multi-Column Layout for Desktop readability */}
                <div className="space-y-12">
                    {sections.map((section, idx) => (
                        <div key={idx} className="prose prose-lg prose-slate max-w-none">
                            <h3 className="text-2xl font-bold text-slate-900 mb-4 border-l-4 border-brand-500 pl-4">{section.heading}</h3>
                            <div className="text-slate-600 leading-relaxed space-y-4">
                                {section.content}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Important Bullet Points presented beautifully */}
                {bulletPoints.length > 0 && (
                    <div className="mt-16 bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-100">
                        <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-widest text-brand-600">Key Takeaways</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {bulletPoints.map((point, idx) => (
                                <div key={idx} className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0 mt-0.5" />
                                    <p className="text-slate-700 font-medium leading-relaxed">{point}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
};

export default SeoContentBlock;
