import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowLeft, ShoppingCart, Share2, MousePointer2, MessageSquare, BarChart3, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import LeadGenCta from '../LeadGenCta.tsx';
import heroImage from '../../More Orders.png';

const SocialMediaOrdersBlog: React.FC = () => {
    return (
        <div className="page-transition bg-white min-h-screen pt-24 pb-16">
            <Helmet>
                <title>How to Get More Orders Using Social Media Marketing | KPM Digital Solutions</title>
                <meta name="description" content="Stop chasing likes and start chasing orders. Learn the exact social media conversion strategy involving platform selection, offer-based marketing, and WhatsApp funnels." />
            </Helmet>

            {/* Hero Section */}
            <div className="w-full bg-slate-50 border-b border-slate-100 py-16 lg:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link to="/blog" className="inline-flex items-center text-brand-500 font-bold hover:text-brand-600 transition-colors mb-8 group">
                        <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                        Back to Blog
                    </Link>

                    <div className="flex items-center space-x-3 mb-6">
                        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-bold flex items-center">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Conversion Optimization
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight">
                        Get More Orders Using Social Media
                    </h1>

                    <div className="flex flex-wrap items-center text-slate-500 text-sm font-medium gap-6">
                        <div className="flex items-center">
                            <Calendar className="w-5 h-5 mr-2 text-brand-500" />
                            March 20, 2026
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
                        alt="Digital marketing ads and conversion funnels"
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
                        Likes don't pay the bills. Orders do. If your social media strategy is focused on "reach" but your revenue is stagnant, you have a conversion problem. Here is how to turn your social media followers into paying customers.
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <Globe className="w-8 h-8 text-brand-500 mr-4" />
                        Platform Selection
                    </h2>
                    <p className="mb-6 text-slate-600 leading-relaxed">
                        Every platform has a different "Intent Profile." In 2026, you must allocate your resources where the highest buying intent lies.
                    </p>
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-10">
                        <ul className="space-y-4 m-0 p-0 list-none">
                            <li className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                                <Share2 className="w-5 h-5 text-pink-500 mr-3" />
                                <span className="text-slate-700 font-bold">Instagram:</span>
                                <span className="ml-2 text-slate-600">Visual Discovery & "Impulse" Ordering.</span>
                            </li>
                            <li className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                                <Sparkles className="w-5 h-5 text-blue-500 mr-3" />
                                <span className="text-slate-700 font-bold">TikTok/Reels:</span>
                                <span className="ml-2 text-slate-600">Viral Reach & Awareness.</span>
                            </li>
                            <li className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                                <MessageSquare className="w-5 h-5 text-green-500 mr-3" />
                                <span className="text-slate-700 font-bold">WhatsApp:</span>
                                <span className="ml-2 text-slate-600">The "Closer" – where 80% of conversions happen.</span>
                            </li>
                        </ul>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <MousePointer2 className="w-8 h-8 text-brand-500 mr-4" />
                        Offer-Based Marketing
                    </h2>
                    <p className="mb-6 text-slate-600 leading-relaxed">
                        Stop posting generic "We are open" photos. To get orders, you need a friction-less "Incentive to Act."
                    </p>
                    <div className="border-l-4 border-brand-500 pl-6 my-8">
                        <p className="text-slate-800 font-bold italic text-lg mb-2">"DM us 'HUNGRY' for a secret 15% discount code valid for the next 2 hours."</p>
                        <p className="text-slate-500 text-sm m-0">This creates scarcity, tracks conversion, and starts a direct conversation.</p>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <BarChart3 className="w-8 h-8 text-brand-500 mr-4" />
                        Retargeting Customers
                    </h2>
                    <p className="mb-6 text-slate-600 leading-relaxed">
                        The "Rule of 7" still applies. A customer needs to see your brand multiple times before they trust you enough to order.
                    </p>
                    <div className="bg-slate-900 text-white p-8 rounded-2xl mb-10 overflow-hidden relative">
                        <CheckCircle2 className="absolute -right-6 -bottom-6 w-32 h-32 text-white/5" />
                        <h4 className="text-brand-400 font-bold mb-4 uppercase tracking-widest text-sm">Winning Retargeting Logic:</h4>
                        <ul className="space-y-4 m-0 list-disc pl-5">
                            <li><strong>Day 1-3:</strong> Show them a video of the most popular dish.</li>
                            <li><strong>Day 4-7:</strong> Show them a customer review or testimonial.</li>
                            <li><strong>Day 7+:</strong> Offer a "Return Soon" exclusive coupon.</li>
                        </ul>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6 border-b border-slate-200 pb-4 flex items-center">
                        <MessageSquare className="w-8 h-8 text-brand-500 mr-4" />
                        WhatsApp Conversion Funnel
                    </h2>
                    <p className="mb-6 text-slate-600 leading-relaxed">
                        In 2026, the shortest path from "I'm hungry" to "Order Confirmed" is WhatsApp.
                    </p>
                    <p className="mb-10 text-slate-600 leading-relaxed">
                        By integrating <strong>Click-to-WhatsApp (CTWA)</strong> ads, you bypass the friction of a slow website or a complex app. A customer clicks an ad on Instagram, a chat window opens, and they are one "Hello" away from an automated bot taking their order.
                    </p>

                    <div className="bg-brand-500 text-white p-10 rounded-3xl text-center shadow-xl mt-16 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <ShoppingCart className="w-32 h-32" />
                        </div>
                        <p className="text-2xl font-black mb-4">Ready to turn reach into revenue?</p>
                        <p className="text-white/80 mb-0 font-medium">Let KPM build your conversion engine today.</p>
                    </div>
                </div>
            </div>

            <LeadGenCta />
        </div>
    );
};

export default SocialMediaOrdersBlog;
