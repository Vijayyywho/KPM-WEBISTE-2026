import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

import imgRealEstate from '../realestatebog (1).png';
import imgHowToSell from '../Howtosell (1).png';
import imgRestaurant from '../Restaurant.png';
import imgLocalSeo from '../Localseo.png';
import imgRestaurantMistakes from '../Rstaurant3.png';
import imgAds from '../Ads.png';
import imgRestaurant2026 from '../Restaurant Marketing 2026.png';
import imgMoreOrders from '../More Orders.png';
import imgGoaResort from '../Goa Resort Markeing.png';
import imgResortBooking from '../Resort Booking.png';

const mockPosts = [
  {
    id: 'post-new',
    title: 'Real Estate Lead Generation Strategy in Mumbai (2026 Guide)',
    excerpt: 'Discover the exact real estate lead generation funnel, cost per lead breakdown, and how KPM generates 80-100 qualified leads in Mumbai.',
    category: 'Real Estate',
    date: 'March 18, 2026',
    author: 'Growth Team',
    imageUrl: imgRealEstate,
    link: '/blog/real-estate-lead-generation-mumbai'
  },
  {
    id: 'post-new-2',
    title: 'How to Sell Flats Faster Using Digital Marketing (2026)',
    excerpt: 'Discover the ultimate real estate marketing combo: professional shoots, engaging content, and targeted ad funnels to move inventory fast.',
    category: 'Real Estate',
    date: 'March 20, 2026',
    author: 'Creative Team',
    imageUrl: imgHowToSell,
    link: '/blog/sell-flats-faster-digital-marketing'
  },
  {
    id: 'post-new-3',
    title: 'How Restaurants Can Increase Footfall Using Instagram Reels',
    excerpt: 'Static imagery is dead. Learn the exact hooks, audio trends, and shooting techniques that generate viral reach for restaurants.',
    category: 'F&B Marketing',
    date: 'March 22, 2026',
    author: 'Social Media Team',
    imageUrl: imgRestaurant,
    link: '/blog/increase-restaurant-footfall-instagram'
  },
  {
    id: 'post-new-4',
    title: 'Local SEO for Real Estate Agents in Mumbai (Step-by-Step Guide)',
    excerpt: 'Dominate your Mumbai neighborhood with this step-by-step Local SEO guide for real estate agents covering map placements and "near me" searches.',
    category: 'SEO Strategy',
    date: 'March 24, 2026',
    author: 'Search Team',
    imageUrl: imgLocalSeo,
    link: '/blog/local-seo-real-estate-mumbai'
  },
  {
    id: 'post-new-5',
    title: 'Top 5 Restaurant Marketing Mistakes That Kill Your Business',
    excerpt: 'Are you making these 5 deadly restaurant marketing mistakes? Learn why your tables are empty and how to fix your visual content immediately.',
    category: 'Marketing Mistakes',
    date: 'March 25, 2026',
    author: 'Growth Team',
    imageUrl: imgRestaurantMistakes,
    link: '/blog/restaurant-marketing-mistakes'
  },
  {
    id: 'post-new-6',
    title: 'Facebook Ads for Real Estate: Complete Guide to Get Quality Leads',
    excerpt: 'Stop wasting budget on junk leads. Learn the exact Facebook Ads targeting and creative strategies to generate highly qualified real estate buyer leads.',
    category: 'Paid Advertising',
    date: 'March 26, 2026',
    author: 'Ad Operations Team',
    imageUrl: imgAds,
    link: '/blog/facebook-ads-real-estate-leads'
  },
  {
    id: 'post-new-7',
    title: 'Restaurant Marketing Strategy That Works in 2026',
    excerpt: 'Use the 4km / 5-7km / 7km location-based strategy to dominate your local market and scale your restaurant footfall fast.',
    category: 'Growth Strategy',
    date: 'March 20, 2026',
    author: 'Growth Team',
    imageUrl: imgRestaurant2026,
    link: '/blog/restaurant-marketing-strategy-2026'
  },
  {
    id: 'post-new-8',
    title: 'How to Get More Orders Using Social Media Marketing',
    excerpt: 'Stop chasing likes and start chasing orders. Learn the exact social media conversion strategy involving platform selection and WhatsApp funnels.',
    category: 'Conversion Optimization',
    date: 'March 20, 2026',
    author: 'Growth Team',
    imageUrl: imgMoreOrders,
    link: '/blog/get-more-orders-social-media'
  },
  {
    id: 'post-new-9',
    title: 'Digital Marketing Strategy for Resorts in Goa (2026 Guide)',
    excerpt: 'Unlock the location-based SEO goldmine for your Goa resort and attract the new wave of experiential tourists.',
    category: 'Hospitality Growth',
    date: 'March 20, 2026',
    author: 'Growth Team',
    imageUrl: imgGoaResort,
    link: '/blog/resort-marketing-strategy-goa-2026'
  },
  {
    id: 'post-new-10',
    title: 'How Resorts Can Increase Bookings Using Social Media',
    excerpt: 'Turn wanderlust into confirmed bookings. Learn how resorts use emotional storytelling and high-end visuals to dominate social media.',
    category: 'Hospitality Growth',
    date: 'March 20, 2026',
    author: 'Growth Team',
    imageUrl: imgResortBooking,
    link: '/blog/increase-resort-bookings-social-media'
  }
];

const Blog: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-brand-500 uppercase tracking-widest mb-4">Insights & Updates</p>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
            The KPM <span className="text-brand-500">Growth Blog</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Actionable strategies, industry news, and deep dives into the performance marketing tactics that drive real revenue.
          </p>
        </div>

        {/* Dynamic Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {mockPosts.map((post) => (
            <div key={post.id} className="group bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">

              {/* Image Container with Hover Effect */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={`${post.title} - KPM Digital Solutions Blog`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm flex items-center">
                  <Tag className="w-4 h-4 text-brand-500 mr-2" />
                  <span className="text-sm font-bold text-slate-900">{post.category}</span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center text-slate-500 text-sm font-medium mb-4 space-x-6">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-brand-500" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2 text-brand-500" />
                    {post.author}
                  </div>
                </div>

                <h2 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-brand-600 transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-6 border-t border-slate-100">
                  <Link to={(post as any).link || "#"} className="inline-flex items-center text-brand-500 font-bold hover:text-brand-600 transition-colors group/link">
                    Read Article
                    <ArrowRight className="ml-2 w-5 h-5 transform group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
