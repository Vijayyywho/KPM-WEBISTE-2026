import React from 'react';
import { ArrowRight, PlayCircle, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import teamImg from "../bgimg.webp"

interface LandingHeroProps {
    badgeText: string;
    title: React.ReactNode;
    description: string;
    location?: string;
    themeColor?: 'blue' | 'orange' | 'purple' | 'green' | 'pink' | 'brand';
}

const themeStyles = {
    blue: {
        glow: 'bg-blue-200',
        button: 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30',
        buttonText: 'text-blue-600',
        iconBg: 'bg-blue-100',
        pulse: 'bg-blue-500'
    },
    orange: {
        glow: 'bg-orange-200',
        button: 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/30',
        buttonText: 'text-orange-600',
        iconBg: 'bg-orange-100',
        pulse: 'bg-orange-500'
    },
    purple: {
        glow: 'bg-purple-200',
        button: 'bg-purple-600 hover:bg-purple-700 shadow-purple-500/30',
        buttonText: 'text-purple-600',
        iconBg: 'bg-purple-100',
        pulse: 'bg-purple-500'
    },
    green: {
        glow: 'bg-green-200',
        button: 'bg-green-600 hover:bg-green-700 shadow-green-500/30',
        buttonText: 'text-green-600',
        iconBg: 'bg-green-100',
        pulse: 'bg-green-500'
    },
    pink: {
        glow: 'bg-pink-200',
        button: 'bg-pink-500 hover:bg-pink-600 shadow-pink-500/30',
        buttonText: 'text-pink-600',
        iconBg: 'bg-pink-100',
        pulse: 'bg-pink-500'
    },
    brand: {
        glow: 'bg-brand-100',
        button: 'bg-brand-500 hover:bg-brand-600 shadow-brand-500/30',
        buttonText: 'text-brand-500',
        iconBg: 'bg-brand-100',
        pulse: 'bg-green-500'
    }
};

const LandingHero: React.FC<LandingHeroProps> = ({ badgeText, title, description, location = 'India', themeColor = 'brand' }) => {
    const theme = themeStyles[themeColor];

    return (
        <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden bg-slate-50">
            <div className={`absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full ${theme.glow} opacity-60 blur-3xl`}></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-slate-200 opacity-50 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center">
                    <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 text-sm font-bold mb-6">
                            <span className={`w-2 h-2 rounded-full ${theme.pulse} mr-2 animate-pulse`}></span>
                            {badgeText}
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                            {title}
                        </h1>

                        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            {description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                            <Link to="/contact" className={`px-8 py-4 rounded-lg text-white font-bold shadow-lg transition-all transform hover:-translate-y-1 flex items-center w-full sm:w-auto justify-center ${theme.button}`}>
                                Start Growth <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link to="/portfolio" className="px-8 py-4 rounded-lg bg-white text-slate-700 border border-slate-200 font-bold hover:bg-slate-50 transition-all flex items-center w-full sm:w-auto justify-center shadow-sm">
                                View Our Work <PlayCircle className={`ml-2 w-5 h-5 ${theme.buttonText}`} />
                            </Link>
                        </div>

                        <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm font-semibold text-slate-500">
                            <div className="flex items-center"><MapPin className={`w-4 h-4 mr-1 ${theme.buttonText}`} /> {location}</div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10">
                            <img
                                src={teamImg}
                                alt="Award-winning digital marketing agency team managing Google and Meta ad campaigns for F&B and Real Estate brands in India"
                                className="rounded-2xl shadow-2xl border-4 border-white w-full object-contain h-auto"
                                fetchPriority="high"
                                loading="eager"
                                decoding="sync"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 animate-bounce duration-3000">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${theme.iconBg}`}>
                                        <svg className={`w-6 h-6 ${theme.buttonText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase">Success Rate</p>
                                        <p className="text-lg font-bold text-slate-900">99.9%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LandingHero;
