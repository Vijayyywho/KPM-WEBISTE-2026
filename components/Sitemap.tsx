import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Sitemap: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const sitemapData = [
        {
            title: 'Main Pages',
            links: [
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'AI Tools', path: '/ai-tools' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contact Us', path: '/contact' },
            ],
        },
        {
            title: 'Industry Experts (Landing Pages)',
            links: [
                { name: 'Real Estate Digital Marketing in Mumbai', path: '/real-estate-digital-marketing-mumbai' },
                { name: 'Restaurant Marketing Agency in Goa', path: '/restaurant-marketing-agency-goa' },
                { name: 'Resort Marketing Services in India', path: '/resort-marketing-services-india' },
                { name: 'Digital Marketing Agency in Palghar', path: '/digital-marketing-agency-palghar' },
                { name: 'Social Media Marketing in Mumbai', path: '/social-media-marketing-mumbai' },
            ],
        },
        {
            title: 'Blog Articles',
            links: [
                { name: 'Real Estate Lead Generation in Mumbai', path: '/blog/real-estate-lead-generation-mumbai' },
                { name: 'How to Sell Flats Faster with Digital Marketing', path: '/blog/sell-flats-faster-digital-marketing' },
                { name: 'Increase Restaurant Footfall with Instagram Reels', path: '/blog/increase-restaurant-footfall-instagram' },
                { name: 'Local SEO for Real Estate in Mumbai', path: '/blog/local-seo-real-estate-mumbai' },
                { name: 'Top 5 Restaurant Marketing Mistakes', path: '/blog/restaurant-marketing-mistakes' },
                { name: 'Facebook Ads for Real Estate Leads', path: '/blog/facebook-ads-real-estate-leads' },
                { name: 'Restaurant Marketing Strategy 2026', path: '/blog/restaurant-marketing-strategy-2026' },
                { name: 'Get More Orders via Social Media', path: '/blog/get-more-orders-social-media' },
                { name: 'Goa Resort Marketing Strategy 2026', path: '/blog/resort-marketing-strategy-goa-2026' },
                { name: 'Increase Resort Bookings via Social Media', path: '/blog/increase-resort-bookings-social-media' },
            ],
        },
    ];

    return (
        <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-outfit">
                        Website <span className="text-brand-500">Sitemap</span>
                    </h1>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Navigate through all pages, services, and informative articles on the KPM Digital Solutions website.
                    </p>
                </div>

                {/* Sitemap Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {sitemapData.map((section, index) => (
                        <div key={index} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">
                                {section.title}
                            </h2>
                            <ul className="space-y-4">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <Link
                                            to={link.path}
                                            className="group flex items-center text-slate-600 hover:text-brand-600 transition-colors"
                                        >
                                            <ChevronRight className="w-4 h-4 mr-2 text-brand-400 group-hover:translate-x-1 transition-transform" />
                                            <span className="text-[15px] font-medium">{link.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Sitemap;
