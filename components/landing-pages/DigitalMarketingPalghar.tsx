import React from 'react';
import LandingHero from '../LandingHero.tsx';
import Services from '../Services.tsx';
import WhyChooseUs, { FeatureItem } from '../WhyChooseUs.tsx';
import Testimonials from '../Testimonials.tsx';
import LeadGenCta from '../LeadGenCta.tsx';
import SeoContentBlock from '../SeoContentBlock.tsx';
import { Search, Share2, MonitorSmartphone, Trophy, PieChart, BadgeIndianRupee } from 'lucide-react';

const palgharServices = [
    {
        id: '01',
        title: 'Search Engine Optimization',
        description: 'Rank higher on Google and get discovered by local and national customers.',
        longDescription: 'We help Palghar businesses dominate search engine results. From local Google My Business optimization to comprehensive on-page SEO, we drive organic traffic that converts.',
        features: ['Keyword Research & Strategy', 'On-Page & Off-Page SEO', 'Local SEO & GMB', 'Technical SEO Audits', 'Monthly Ranking Reports'],
        icon: <Search className="w-8 h-8" />
    },
    {
        id: '02',
        title: 'Social Media Strategy',
        description: 'Engaging content and community building across Facebook, Instagram, and LinkedIn.',
        longDescription: 'Build a strong online brand presence. We handle everything from content calendar creation to graphic design and community management.',
        features: ['Content Strategy', 'Graphic Design & Reels', 'Community Engagement', 'Competitor Analysis', 'Brand Voice Development'],
        icon: <Share2 className="w-8 h-8" />
    },
    {
        id: '03',
        title: 'Web Design & Dev',
        description: 'Modern, fast-loading, and mobile-responsive websites that act as your 24/7 salesperson.',
        longDescription: 'A great business needs a great website. We build customized websites using modern tech stacks to ensure speed, security, and a beautiful user experience.',
        features: ['Custom UI/UX Design', 'Mobile-First Development', 'E-commerce Integration', 'Speed Optimization', 'Website Maintenance'],
        icon: <MonitorSmartphone className="w-8 h-8" />
    }
];

const palgharFeatures: FeatureItem[] = [
    {
        title: "Palghar's Trusted Agency",
        desc: "We are local experts. We understand the rapidly growing business landscape of Palghar and surrounding regions.",
        icon: <Trophy className="w-8 h-8" />,
        color: "bg-blue-100 text-blue-600"
    },
    {
        title: "Transparent Reporting",
        desc: "No confusing jargon. You get clear, easy-to-understand reports detailing exactly how your campaigns are performing.",
        icon: <PieChart className="w-8 h-8" />,
        color: "bg-green-100 text-green-600"
    },
    {
        title: "Affordable High ROI",
        desc: "Premium agency quality without the premium price tag. Our solutions are designed to deliver maximum return on your investment.",
        icon: <BadgeIndianRupee className="w-8 h-8" />,
        color: "bg-purple-100 text-purple-600"
    }
];

const DigitalMarketingPalghar = () => {
    return (
        <div className="page-transition">
            {/* The H1 is embedded within the title prop for SEO compliance */}
            <LandingHero
                themeColor="purple"
                badgeText="Top Digital Agency"
                title={
                    <>
                        #1 <span className="text-accent-red">DIGITAL MARKETING</span><br />
                        <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800">
                            Digital Marketing Agency in Palghar
                        </span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 via-purple-500 to-brand-500 animate-gradient-x">
                            in Palghar
                        </span>
                    </>
                }
                description="We are Palghar's leading digital marketing experts, providing end-to-end solutions that help local businesses scale online. From SEO and social media to precise performance marketing, we deliver ROI-focused results for your business."
                location="Palghar"
            />
            <div className="pt-16 lg:pt-24 bg-white">
                <Services
                    customServices={palgharServices}
                    title={<><span className="text-brand-500">End-to-End</span> <br />Digital Solutions</>}
                    subtitle="Comprehensive marketing services for Palghar businesses"
                />
            </div>

            <SeoContentBlock 
                mainHeading="The Premier Digital Marketing Agency in Palghar Driving Hyper-Local Growth"
                introParagraph="Palghar is rapidly emerging as a massive commercial and industrial hub. As local businesses expand, relying on word-of-mouth or traditional flyers is no longer sufficient. You need a dominant online presence. As the leading Digital Marketing Agency in Palghar, we provide enterprise-grade marketing solutions tailored specifically for local businesses, from manufacturers in Boisar to retail chains across the district."
                sections={[
                    {
                        heading: "Local SEO: Dominating 'Near Me' Searches",
                        content: (
                            <>
                                <p>Whether you run an educational institute, a hospital, or an industrial manufacturing unit in Palghar, the first thing your prospective clients do is search on Google. Our comprehensive Local SEO strategies ensure that when someone searches for your services, your Google My Business listing and website appear at the absolute top of the results.</p>
                                <br/>
                                <p>We build robust local citations, optimize your website structure for location-based keywords, and aggressively manage your online reviews to build unshakeable local trust.</p>
                            </>
                        )
                    },
                    {
                        heading: "Website Design & Development for Local Commerce",
                        content: (
                            <p>A Facebook page is not a replacement for a professional website. We build blazing-fast, mobile-responsive, and SEO-optimized websites that act as your 24/7 digital storefront. Whether you need a lead generation funnel for a service business or a full e-commerce solution to sell products locally and nationally, our development team ensures your digital infrastructure is built to scale.</p>
                        )
                    },
                    {
                        heading: "Performance Ads & Social Media Management",
                        content: (
                            <p>Reach over 500,000 active social media users within the Palghar district. We run highly targeted Facebook, Instagram, and Google campaigns focusing specifically on local demographics, interests, and purchasing behavior. Along with paid ads, our organic social media management keeps your brand engaged with the local community, building long-term loyalty and turning followers into vocal brand advocates.</p>
                        )
                    }
                ]}
                bulletPoints={[
                    "Hyper-local Google My Business (GMB) Optimization.",
                    "Lead generating, fast-loading Website Development.",
                    "Targeted Facebook & Instagram Ads specifically for the Palghar region.",
                    "End-to-end digital transformation for traditional brick-and-mortar businesses."
                ]}
            />

            <WhyChooseUs
                customFeatures={palgharFeatures}
                title={<>Why Palghar Businesses <span className="text-brand-500">Choose KPM</span></>}
            />
            <Testimonials />
            <LeadGenCta />
        </div>
    );
};

export default DigitalMarketingPalghar;
