import React from 'react';
import LandingHero from '../LandingHero.tsx';
import Services from '../Services.tsx';
import WhyChooseUs, { FeatureItem } from '../WhyChooseUs.tsx';
import Testimonials from '../Testimonials.tsx';
import LeadGenCta from '../LeadGenCta.tsx';
import SeoContentBlock from '../SeoContentBlock.tsx';
import { Utensils, Camera, MapPin, Users, Star, Award } from 'lucide-react';

const restaurantServices = [
    {
        id: '01',
        title: 'Food Photography',
        description: 'Drool-worthy visual content that makes tourists and locals crave your menu.',
        longDescription: 'In Goa\'s competitive food scene, visuals are everything. Our cinematic reels and professional food photography capture the vibe of your restaurant.',
        features: ['Cinematic Reels', 'Menu Photography', 'Vibe Coverage', 'Influencer Collabs', 'High-End Editing'],
        icon: <Camera className="w-8 h-8" />
    },
    {
        id: '02',
        title: 'Local SEO & GMB',
        description: 'Dominate "restaurants near me" searches when tourists are looking for a place to eat.',
        longDescription: 'We optimize your Google My Business profile to ensure you rank #1 when hungry visitors map their next meal in Goa.',
        features: ['Google By Business Optimization', 'Review Management', 'Local Citations', 'Menu SEO', 'Geo-Targeted Ads'],
        icon: <MapPin className="w-8 h-8" />
    },
    {
        id: '03',
        title: 'Social Media Growth',
        description: 'Build a passionate community of food lovers and drive weekend footfall.',
        longDescription: 'We manage your Instagram and Facebook to build hype, promote events, and keep your tables fully booked all season round.',
        features: ['Daily Aesthetic Posts', 'Event Promotion', 'Community Management', 'Giveaways & Collabs', 'Trend Jacking'],
        icon: <Utensils className="w-8 h-8" />
    }
];

const restaurantFeatures: FeatureItem[] = [
    {
        title: "Footfall Focused",
        desc: "Likes are good, but table bookings are better. Our campaigns are designed to put people in your seats.",
        icon: <Users className="w-8 h-8" />,
        color: "bg-red-100 text-red-600"
    },
    {
        title: "Goa Dining Experts",
        desc: "We know the seasonal trends of Goa, from monsoon specials to peak December tourist targeting.",
        icon: <MapPin className="w-8 h-8" />,
        color: "bg-yellow-100 text-yellow-600"
    },
    {
        title: "Influencer Network",
        desc: "Direct access to Goa's top food and travel bloggers to instantly amplify your restaurant's reach.",
        icon: <Star className="w-8 h-8" />,
        color: "bg-pink-100 text-pink-600"
    }
];

const RestaurantGoa = () => {
    return (
        <div className="page-transition">
            {/* The H1 is embedded within the title prop for SEO compliance */}
            <LandingHero
                themeColor="orange"
                badgeText="Top Restaurant Marketers"
                title={
                    <>
                        LEADING <span className="text-accent-red">RESTAURANT</span><br />
                        <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800">
                            Restaurant Marketing Agency
                        </span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 via-purple-500 to-brand-500 animate-gradient-x">
                            in Goa
                        </span>
                    </>
                }
                description="We specialize in helping restaurants, cafes, and bars in Goa attract more footfall, increase online orders, and build a loyal customer base. Leverage our AI-powered social media and local SEO strategies to stand out in Goa's vibrant food scene."
                location="Goa"
            />
            <div className="pt-16 lg:pt-24 bg-white">
                <Services />
            </div>
            
            <SeoContentBlock 
                mainHeading="The Premier Restaurant Marketing Agency in Goa for Cafes, Pubs, & Fine Dining"
                introParagraph="Goa’s culinary landscape is vibrant, rapidly evolving, and fiercely competitive. From the bustling shacks of Baga to the premium fine-dining restaurants overlooking Vagator, having great food is no longer the sole driver of success. As a specialized Restaurant Marketing Agency in Goa, we bridge the gap between your incredible menu and the thousands of hungry tourists and locals looking for their next unforgettable meal."
                sections={[
                    {
                        heading: "Visual Storytelling & Unbeatable Aesthetics",
                        content: (
                            <>
                                <p>People eat with their eyes first. If your Instagram feed doesn't instantly make someone's mouth water, you are losing table bookings. We deploy a professional in-house team of food photographers and videographers to capture the true essence of your dishes, the energy of your bartenders, and the unique ambiance of your venue. We turn standard food shots into viral, thumb-stopping Reels that dominate the Explore page.</p>
                                <br/>
                                <p>We don't just post pictures; we engineer a brand identity that turns your restaurant into a 'must-visit' heavily pinned location for tourists planning their Goa itineraries.</p>
                            </>
                        )
                    },
                    {
                        heading: "Dominating Local SEO & Google My Business",
                        content: (
                            <p>When tourists are in Goa, they rely heavily on Google Maps to find places like 'best seafood near me', 'live music cafe in Anjuna', or 'top fine dining in Panjim'. If you aren't appearing in the top 3 of the 'Google Local Pack', you do not exist. We aggressively optimize your Google My Business profile, manage guest reviews, and optimize menu keywords to ensure your restaurant captures intense, high-intent local footfall.</p>
                        )
                    },
                    {
                        heading: "Influencer Marketing & Event Promotion",
                        content: (
                            <p>Hype is the currency of Goa’s hospitality scene. We possess an extensive, vetted network of lifestyle, travel, and food influencers across India. Whether you are hosting a techno sundowner, launching a new monsoon menu, or simply trying to push weekday capacity, our localized influencer campaigns and targeted performance marketing ads ensure your events are sold out and your tables are booked weeks in advance.</p>
                        )
                    }
                ]}
                bulletPoints={[
                    "High-end Food Photography & Viral Instagram Reels Production.",
                    "Aggressive Google My Business & Local SEO Optimization.",
                    "Targeted Meta Ads to drive weekend table bookings & event RSVPs.",
                    "Comprehensive Food Blogger & Influencer Outreach Programs."
                ]}
            />

            <WhyChooseUs />
            <Testimonials />
            <LeadGenCta />
        </div>
    );
};

export default RestaurantGoa;
