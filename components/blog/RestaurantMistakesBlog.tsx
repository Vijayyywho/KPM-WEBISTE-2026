import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, Tag, ArrowLeft, AlertTriangle, XCircle, CameraOff, Users, Percent, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import LeadGenCta from '../LeadGenCta.tsx';
import heroImage from '../../Rstaurant3.png';

const RestaurantMistakesBlog: React.FC = () => {
    return (
        <div className="page-transition bg-white min-h-screen pt-24 pb-16">
            <Helmet>
                <title>Top 5 Restaurant Marketing Mistakes That Kill Your Business</title>
                <meta name="description" content="Are you making these 5 deadly restaurant marketing mistakes? Learn why your tables are empty and how to fix your visual content, offers, and consistency immediately." />
            </Helmet>

            {/* Hero Section */}
            <div className="w-full bg-slate-50 border-b border-slate-100 py-16 lg:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link to="/blog" className="inline-flex items-center text-brand-500 font-bold hover:text-brand-600 transition-colors mb-8 group">
                        <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                        Back to Blog
                    </Link>

                    <div className="flex items-center space-x-3 mb-6">
                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold flex items-center">
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Marketing Mistakes
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight">
                        Restaurant Marketing Mistakes
                    </h1>

                    <div className="flex flex-wrap items-center text-slate-500 text-sm font-medium gap-6">
                        <div className="flex items-center">
                            <Calendar className="w-5 h-5 mr-2 text-brand-500" />
                            March 25, 2026
                        </div>
                        <div className="flex items-center">
                            <User className="w-5 h-5 mr-2 text-brand-500" />
                            Growth Team
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Hero Image */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[21/9]">
                    <img
                        src={heroImage}
                        alt="Empty restaurant tables"
                        className="w-full h-full object-cover"
                        fetchPriority="high"
                        loading="eager"
                        decoding="sync"
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="prose prose-lg prose-slate max-w-none">
                    <p className="lead text-xl text-slate-600 mb-10 font-medium leading-relaxed">
                        It doesn't matter if you have the best chef in the city or a multi-million rupee interior design setup. If your marketing is broken, your tables will stay empty. Here are the top 5 restaurant marketing mistakes that are quietly killing your business.
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <span className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl mr-4 flex-shrink-0">1</span>
                        Ignoring Social Media
                    </h2>
                    <p className="mb-6 text-slate-600">
                        In 2026, if you are not on Instagram and TikTok, your restaurant does not exist. Diners do not use Google to find where to eat on a Friday night; they use social media search. If you’re relying solely on walk-ins and outdated portal listings, you are ignoring the largest demographic of spenders in your city.
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <span className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl mr-4 flex-shrink-0">2</span>
                        Poor Visual Content
                    </h2>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-6 flex items-start">
                        <CameraOff className="w-8 h-8 text-slate-400 mr-4 flex-shrink-0 mt-1" />
                        <div>
                            <p className="font-bold text-slate-800 m-0 mb-2">The iPhone Flash Trap</p>
                            <p className="text-slate-600 m-0 text-sm leading-relaxed">Posting dimly lit, unappetizing photos of your food taken with a smartphone flash actively repels customers. Your digital presence must match (or exceed) the quality of your physical plating. If your content looks cheap, people assume your food is cheap.</p>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <span className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl mr-4 flex-shrink-0">3</span>
                        No Target Audience
                    </h2>
                    <p className="mb-6 text-slate-600 flex items-start">
                        <XCircle className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-1" />
                        <span>"Everyone who likes food is our customer." <strong>Wrong.</strong></span>
                    </p>
                    <p className="mb-6 text-slate-600">
                        A romantic fine dining spot targets a completely different demographic than a loud sports bar. If your digital messaging tries to appeal to college students, corporate executives, and families with toddlers all at once, you will resonate with <em>no one</em>. Your ads, influencer collabs, and tone of voice must be laser-focused on your core patron.
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <span className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl mr-4 flex-shrink-0">4</span>
                        No Offers Strategy
                    </h2>
                    <p className="mb-6 text-slate-600">
                        Running a "10% off" discount permanently is not a strategy; it's a desperate margin-killer. Customers become blind to static discounts.
                    </p>
                    <div className="bg-brand-50 p-6 rounded-2xl border border-brand-100 mb-6">
                        <h4 className="font-bold text-brand-900 mb-3 flex items-center">
                            <Percent className="w-5 h-5 mr-2 text-brand-500" />
                            Smart Offer Engineering:
                        </h4>
                        <ul className="space-y-2 m-0 text-brand-800">
                            <li>Create time-gated scarcity (e.g., "Secret Menu Item Available Only This Thursday").</li>
                            <li>Use experiential offers instead of discounts (e.g., "Complimentary dessert when you book a table through our DM").</li>
                            <li>Build loyalty via exclusive community access.</li>
                        </ul>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <span className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl mr-4 flex-shrink-0">5</span>
                        No Consistency
                    </h2>
                    <p className="mb-6 text-slate-600 flex items-start">
                        <RefreshCcw className="w-6 h-6 text-orange-500 mr-3 flex-shrink-0 mt-1" />
                        <span>Posting 5 times in one week and then going silent for a month destroys algorithmic momentum.</span>
                    </p>
                    <p className="mb-6 text-slate-600">
                        The Instagram and TikTok algorithms favor accounts that show up reliably. When you ghost your audience, you stop appearing on their feeds. When they are deciding where to eat on the weekend, the restaurant that posted consistently throughout the week will get their business, purely due to top-of-mind awareness.
                    </p>

                    <div className="bg-slate-900 text-white p-8 rounded-2xl text-center shadow-xl mt-12">
                        <p className="text-xl font-bold mb-0">Stop bleeding revenue.</p>
                        <p className="text-slate-400 mt-2 mb-0">Audit your digital presence today.</p>
                    </div>
                </div>
            </div>

            <LeadGenCta />
        </div>
    );
};

export default RestaurantMistakesBlog;
