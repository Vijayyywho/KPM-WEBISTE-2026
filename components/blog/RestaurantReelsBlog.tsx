import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, Tag, ArrowLeft, Camera, Video, Percent, Pointer, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import LeadGenCta from '../LeadGenCta.tsx';
import heroImage from '../../Restaurant.png';

const RestaurantReelsBlog: React.FC = () => {
    return (
        <div className="page-transition bg-white min-h-screen pt-24 pb-16">
            <Helmet>
                <title>How to Increase Restaurant Footfall Using Instagram Reels</title>
                <meta name="description" content="A practical guide for restaurants to increase footfall using Instagram Reels. Discover relatable, visual, and highly-converting content formats." />
            </Helmet>

            {/* Hero Section */}
            <div className="w-full bg-slate-50 border-b border-slate-100 py-16 lg:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link to="/blog" className="inline-flex items-center text-brand-500 font-bold hover:text-brand-600 transition-colors mb-8 group">
                        <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                        Back to Blog
                    </Link>

                    <div className="flex items-center space-x-3 mb-6">
                        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-bold flex items-center">
                            <Tag className="w-4 h-4 mr-2" />
                            F&B Marketing
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight">
                        Increase Restaurant Footfall Using Instagram
                    </h1>

                    <div className="flex flex-wrap items-center text-slate-500 text-sm font-medium gap-6">
                        <div className="flex items-center">
                            <Calendar className="w-5 h-5 mr-2 text-brand-500" />
                            March 22, 2026
                        </div>
                        <div className="flex items-center">
                            <User className="w-5 h-5 mr-2 text-brand-500" />
                            Social Media Team
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Hero Image */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[21/9]">
                    <img
                        src={heroImage}
                        alt="Restaurant Food Photography"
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
                        If your restaurant's tables are empty on a Tuesday night, standard Instagram image posts won't save you. The algorithm has changed. People don't want to see a flat lay of your pasta; they want to hear the sizzle, see the cheese pull, and feel the vibe of your dining room.
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Why Reels Work for Restaurants</h2>
                    <p className="mb-6 text-slate-600">
                        Instagram Reels are currently the only way to reach non-followers organically. They offer a highly visceral, relatable format that triggers a psychological craving. Let's look at the science: visual food content activates the brain's reward centers before a customer even steps foot in your restaurant.
                    </p>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-start">
                            <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0 mt-1" />
                            <span className="text-slate-700"><strong>Location Tagging:</strong> Reels are aggressively pushed to users geographically close to your restaurant's location tag.</span>
                        </li>
                        <li className="flex items-start">
                            <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0 mt-1" />
                            <span className="text-slate-700"><strong>Shareability:</strong> Diners use Reels as their social currency. They send a Reel to their group chat saying, "We have to go here this weekend!"</span>
                        </li>
                    </ul>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Types of Reels That Go Viral</h2>
                    <p className="mb-6 text-slate-600">
                        You don't need a massive production budget; you need an iPhone, good lighting, and the right formats. Here are the three pillars of highly-converting restaurant content:
                    </p>

                    <div className="bg-slate-50 border-l-4 border-brand-500 p-8 rounded-r-2xl my-8">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                            <Camera className="w-6 h-6 mr-3 text-brand-500" />
                            Food Shots
                        </h3>
                        <p className="text-slate-700 m-0 leading-relaxed">
                            Focus on extreme close-ups. <strong>Motion is key.</strong> Don't just show a burger—show the sauce dripping, the bun being squeezed, or the steam rising from a hot skillet. Sync these sharp, high-definition clips to a fast-paced trending audio track. Sensory overload converts scrollers into diners.
                        </p>
                    </div>

                    <div className="bg-slate-50 border-l-4 border-emerald-500 p-8 rounded-r-2xl my-8">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                            <Video className="w-6 h-6 mr-3 text-emerald-500" />
                            Behind the Scenes
                        </h3>
                        <p className="text-slate-700 m-0 leading-relaxed">
                            Show your chef flaming the wok, or the bartender shaking a signature cocktail. Introduce the staff. Customers love authenticity. A "Day in the Life of Our Head Chef" or "How We Make Our Famous Tiramisu from Scratch" Reel builds a personal connection and trust.
                        </p>
                    </div>

                    <div className="bg-slate-50 border-l-4 border-orange-500 p-8 rounded-r-2xl my-8">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                            <Percent className="w-6 h-6 mr-3 text-orange-500" />
                            Offers & Exclusives
                        </h3>
                        <p className="text-slate-700 m-0 leading-relaxed">
                            "Show this Reel to the waiter for a free dessert." Time-sensitive offers embedded organically within engaging video content create direct footfall tracking. It turns a social media view into a measurable point of sale.
                        </p>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Posting Strategy</h2>
                    <p className="mb-6 text-slate-600">
                        Consistency beats virality. Post 3-4 Reels per week.
                    </p>
                    <p className="mb-6 text-slate-600">
                        <strong>Timing matters:</strong> Post your lunch specials at 11:00 AM when office workers are deciding where to eat. Post your dinner ambience and cocktails between 4:00 PM and 5:30 PM.
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">Call-to-Action Tricks</h2>
                    <p className="mb-6 text-slate-600">
                        Never end a Reel without telling the viewer exactly what to do next. Instead of a boring "Visit us today," use highly-actionable CTAs:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                        <div className="bg-white border text-center p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <Pointer className="w-6 h-6 mx-auto mb-3 text-brand-500" />
                            <p className="font-bold text-slate-800 m-0">"Tag who you are taking here this weekend!"</p>
                        </div>
                        <div className="bg-white border text-center p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <Pointer className="w-6 h-6 mx-auto mb-3 text-brand-500" />
                            <p className="font-bold text-slate-800 m-0">"Click the link in bio to reserve your table."</p>
                        </div>
                    </div>
                </div>
            </div>

            <LeadGenCta />
        </div>
    );
};

export default RestaurantReelsBlog;
