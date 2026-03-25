import React from 'react';
import LandingHero from '../LandingHero.tsx';
import Services from '../Services.tsx';
import WhyChooseUs, { FeatureItem } from '../WhyChooseUs.tsx';
import Testimonials from '../Testimonials.tsx';
import LeadGenCta from '../LeadGenCta.tsx';
import SeoContentBlock from '../SeoContentBlock.tsx';
import { Video, Star, MousePointerClick, TrendingUp, Sparkles, HeartHandshake } from 'lucide-react';

const socialMediaServices = [
    {
        id: '01',
        title: 'Content & Reels Production',
        description: 'High-quality, viral-ready video content tailored for Instagram Reels and YouTube Shorts.',
        longDescription: 'Short-form video is the king of organic growth. Our in-house production team creates engaging, trend-driven Reels that capture attention and drive massive reach.',
        features: ['Scripting & Storyboarding', 'Professional Video Shooting', 'Trend Jacking', 'Dynamic Editing & Effects', 'Thumbnail Design'],
        icon: <Video className="w-8 h-8" />
    },
    {
        id: '02',
        title: 'Influencer Marketing',
        description: 'End-to-end influencer campaigns with Mumbai\'s top creators and micro-influencers.',
        longDescription: 'We connect your brand with the right voices. We handle negotiations, creative briefs, tracking, and reporting to ensure your influencer ROI is maximized.',
        features: ['Influencer Sourcing & Vetting', 'Campaign Strategy', 'Contract Negotiation', 'Content Approval', 'Performance Tracking'],
        icon: <Star className="w-8 h-8" />
    },
    {
        id: '03',
        title: 'Paid Social Ads',
        description: 'Hyper-targeted Meta (Facebook & Instagram) ads to convert followers into paying customers.',
        longDescription: 'Organic reach is just the beginning. We run highly optimized paid social campaigns to retarget engaged users and drive direct sales or leads.',
        features: ['Audience Targeting', 'A/B Creative Testing', 'Pixel Installation & Tracking', 'Retargeting Funnels', 'ROAS Optimization'],
        icon: <MousePointerClick className="w-8 h-8" />
    }
];

const socialMediaFeatures: FeatureItem[] = [
    {
        title: "Viral Growth Hackers",
        desc: "We don't just post; we strategize. We understand the algorithm and build content designed for maximum virality.",
        icon: <TrendingUp className="w-8 h-8" />,
        color: "bg-pink-100 text-pink-600"
    },
    {
        title: "Aesthetic Perfection",
        desc: "Your grid will look flawless. We maintain a premium, cohesive visual identity that elevates your brand perception.",
        icon: <Sparkles className="w-8 h-8" />,
        color: "bg-purple-100 text-purple-600"
    },
    {
        title: "Community First",
        desc: "We focus on building loyal communities, actively engaging with followers to build trust and brand advocacy.",
        icon: <HeartHandshake className="w-8 h-8" />,
        color: "bg-red-100 text-red-600"
    }
];

const SocialMediaMumbai = () => {
    return (
        <div className="page-transition">
            {/* The H1 is embedded within the title prop for SEO compliance */}
            <LandingHero
                themeColor="pink"
                badgeText="Social Media Experts"
                title={
                    <>
                        CREATIVE <span className="text-accent-red">SOCIAL MEDIA</span><br />
                        <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800">
                            Social Media Marketing Agency
                        </span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 via-purple-500 to-brand-500 animate-gradient-x">
                            in Mumbai
                        </span>
                    </>
                }
                description="Transform your social media presence with thumb-stopping content and viral campaigns. We help brands in Mumbai build massive engaged communities, drive influencer collaborations, and turn followers into paying customers."
                location="Mumbai"
            />
            <div className="pt-16 lg:pt-24 bg-white">
                <Services
                    customServices={socialMediaServices}
                    title={<><span className="text-brand-500">Social Media</span> <br />Mastery</>}
                    subtitle="Creative strategies that dominate the feed"
                />
            </div>

            <SeoContentBlock 
                mainHeading="The Most Innovative Social Media Marketing Agency in Mumbai"
                introParagraph="Mumbai is the creative capital of India. It's loud, fast-paced, and highly saturated. To stand out here, generic Canva templates and automated posting won't cut it. You need culturally relevant, hyper-creative content that cuts through the noise. As a premier Social Media Marketing Agency in Mumbai, KPM Digital Solutions crafts viral campaigns, thumb-stopping Reels, and data-driven ad funnels that turn your social presence into a massive revenue engine."
                sections={[
                    {
                        heading: "Mastering Short-Form Video & Instagram Reels",
                        content: (
                            <>
                                <p>Static posts are dying; short-form video is the undisputed king of organic reach. Whether it's Instagram Reels or YouTube Shorts, the algorithm heavily favors dynamic video content. Our in-house production studio handles everything from scripting and storyboarding to professional shoots and trend-jacking edits.</p>
                                <br/>
                                <p>We don't just chase meaningless views. We engineer 'viral architecture' into our video content, ensuring that the millions of views you generate actually translate into brand equity, follower growth, and engaged website traffic.</p>
                            </>
                        )
                    },
                    {
                        heading: "Influencer Marketing & Micro-Creator Networks",
                        content: (
                            <p>Mumbai houses the biggest content creators in the country. We leverage our extensive network of lifestyle, fashion, tech, and food micro-influencers to give your brand authentic voices. Instead of blowing your budget on a single celebrity post with low engagement, we deploy 'creator clusters'—using 20 to 50 targeted micro-influencers simultaneously to flood the feed, creating a massive perception of FOMO and trending hype around your brand.</p>
                        )
                    },
                    {
                        heading: "Paid Social: Turning Followers into Paying Customers",
                        content: (
                            <p>Going viral is great for the ego, but paid social is what pays the bills. Our performance marketing teams run highly aggressive, split-tested advertising campaigns across Meta (Facebook & Instagram), LinkedIn, and Pinterest. By leveraging advanced lookalike audiences, pixel retargeting, and dynamic creative optimization (DCO), we squeeze the maximum Return on Ad Spend (ROAS) out of every single rupee you invest.</p>
                        )
                    }
                ]}
                bulletPoints={[
                    "In-house Reel & Content Production Studio.",
                    "Extensive Mumbai influencer & creator outreach network.",
                    "Advanced Meta Ads scaling & Retargeting funnels.",
                    "Culturally relevant, trend-jacking social strategies."
                ]}
            />

            <WhyChooseUs
                customFeatures={socialMediaFeatures}
                title={<>Why Mumbai Brands <span className="text-brand-500">Love Our Content</span></>}
            />
            <Testimonials />
            <LeadGenCta />
        </div>
    );
};

export default SocialMediaMumbai;
