import React from 'react';
import LandingHero from '../LandingHero.tsx';
import Services from '../Services.tsx';
import WhyChooseUs, { FeatureItem } from '../WhyChooseUs.tsx';
import Testimonials from '../Testimonials.tsx';
import LeadGenCta from '../LeadGenCta.tsx';
import SeoContentBlock from '../SeoContentBlock.tsx';
import { Target, TrendingUp, Key, Building2, UserCheck, ShieldCheck } from 'lucide-react';

const realEstateServices = [
    {
        id: '01',
        title: 'Lead Generation',
        description: 'High-intent property buyer leads using advanced AI targeting and predictive scoring.',
        longDescription: 'We specialize in generating qualified leads for prime real estate in Mumbai. We filter out the noise so your sales team only talks to serious buyers.',
        features: ['Predictive Lead Scoring', 'Meta & Google Ads Funnel', 'CRM Integration', 'Automated Follow-ups', 'Landing Page Optimization'],
        icon: <Target className="w-8 h-8" />
    },
    {
        id: '02',
        title: 'Property Branding',
        description: 'Premium visual identity and digital presence for luxury projects and developers.',
        longDescription: 'Your property deserves a brand as premium as its location. We build compelling digital narratives that resonate with HNI buyers.',
        features: ['Luxury Brand Identity', '3D Walkthrough Promotion', 'Drone & Architectural Shoots', 'Social Media Curation', 'Omnichannel Presence'],
        icon: <Building2 className="w-8 h-8" />
    },
    {
        id: '03',
        title: 'Sales Enablement',
        description: 'Equip your channel partners and sales team with high-converting digital assets.',
        longDescription: 'Marketing doesn\'t stop at the lead. We create the digital brochures, custom AI chatbots, and presentations that help close the deal.',
        features: ['AI Chatbots for 24/7 Queries', 'Digital Brochures', 'Channel Partner Kits', 'Virtual Tour Integrations', 'Sales Analytics Dashboard'],
        icon: <Key className="w-8 h-8" />
    }
];

const realEstateFeatures: FeatureItem[] = [
    {
        title: "Mumbai Market Experts",
        desc: "We understand the nuances of the Mumbai real estate market, from South Bombay luxury to suburban projects.",
        icon: <TrendingUp className="w-8 h-8" />,
        color: "bg-blue-100 text-blue-600"
    },
    {
        title: "Qualified HNI Leads",
        desc: "Our AI-driven approach ensures you get connected with high-net-worth individuals actively looking to invest.",
        icon: <UserCheck className="w-8 h-8" />,
        color: "bg-green-100 text-green-600"
    },
    {
        title: "End-to-End Tracking",
        desc: "Transparent reporting from ad click to site visit. Know exactly which channels drive your site walk-ins.",
        icon: <ShieldCheck className="w-8 h-8" />,
        color: "bg-purple-100 text-purple-600"
    }
];

const RealEstateMumbai = () => {
    return (
        <div className="page-transition">
            {/* The H1 is embedded within the title prop for SEO compliance */}
            <LandingHero
                themeColor="blue"
                badgeText="Top Real Estate Marketers"
                title={
                    <>
                        PREMIER <span className="text-accent-red">REAL ESTATE</span><br />
                        <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800">
                            Real Estate Digital Marketing Agency
                        </span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 via-purple-500 to-brand-500 animate-gradient-x">
                            in Mumbai
                        </span>
                    </>
                }
                description="We help real estate developers, brokers, and agencies in Mumbai generate high-quality leads, build strong brand presence, and increase property sales using advanced, AI-powered digital marketing strategies tailored for the competitive Mumbai real estate market."
                location="Mumbai"
            />
            <div className="pt-16 lg:pt-24 bg-white">
                <Services />
            </div>
            
            <SeoContentBlock 
                mainHeading="Why Mumbai Developers Choose Us as Their Real Estate Digital Marketing Agency"
                introParagraph="In the fiercely competitive real estate market of Mumbai—from ultra-luxury apartments in South Bombay to massive townships in Thane and Kalyan—relying on traditional hoardings and newspaper ads is no longer enough to drive qualified walk-ins. As the premier Real Estate Digital Marketing Agency in Mumbai, KPM Digital Solutions leverages advanced AI, intent-based targeting, and highly optimized sales funnels to convert digital impressions into confirmed site visits and closed bookings."
                sections={[
                    {
                        heading: "Selling A Lifestyle, Not Just Square Footage",
                        content: (
                            <>
                                <p>Real estate isn't a transactional purchase; it is an emotional and financial milestone. Buyers in Mumbai are looking for lifestyle upgrades, proximity to business hubs, solid ROI, and trusted developers. Our marketing strategies are built around aggressive digital storytelling. We don't just market standard floor plans; we market the view from the 40th floor, the convenience of the upcoming metro line, and the luxury of uncompromised living spaces.</p>
                                <br/>
                                <p>By utilizing highly targeted Meta Ads (Facebook and Instagram) and Google Search Intent campaigns, we position your property in front of High-Net-Worth Individuals (HNIs) and qualified NRIs precisely when they are actively searching for investments.</p>
                            </>
                        )
                    },
                    {
                        heading: "Performance Marketing & Predictive Lead Scoring",
                        content: (
                            <p>One of the biggest pain points for real estate developers is dealing with 'junk leads' that waste the sales team's precious time. At KPM, we implement robust CRM integrations and AI-driven predictive lead scoring. This means our campaigns don't just optimize for 'clicks' or 'form fills'—they optimize for actual sales qualified leads (SQLs). We filter out irrelevant traffic and ensure your channel partners and sales executives are only speaking to serious buyers with high intent and verifiable purchasing power.</p>
                        )
                    },
                    {
                        heading: "Omnichannel Presence: From 3D Walkthroughs to Retargeting",
                        content: (
                            <p>A typical buyer takes 30 to 90 days to finalize a property in Mumbai. In that window, we surround them with a persistent omnichannel presence. They might first discover your property via a YouTube pre-roll ad featuring a cinematic drone shot. Later, they will be retargeted on Instagram with an immersive 3D walkthrough reel. Finally, when they search branded keywords on Google, our precise search ads direct them to an optimized landing page engineered to capture their details immediately.</p>
                        )
                    }
                ]}
                bulletPoints={[
                    "Hyper-targeted HNI & NRI digital lead generation.",
                    "End-to-end CRM integration (Salesforce, Zoho, LeadSquared).",
                    "Advanced Google Search intent capturing & Meta Retargeting.",
                    "Reduction in Cost-Per-Lead (CPL) while increasing lead quality & site visits."
                ]}
            />

            <WhyChooseUs />
            <Testimonials />
            <LeadGenCta />
        </div>
    );
};

export default RealEstateMumbai;
