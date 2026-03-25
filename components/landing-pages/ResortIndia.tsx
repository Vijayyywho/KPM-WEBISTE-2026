import React from 'react';
import LandingHero from '../LandingHero.tsx';
import Services from '../Services.tsx';
import WhyChooseUs, { FeatureItem } from '../WhyChooseUs.tsx';
import Testimonials from '../Testimonials.tsx';
import LeadGenCta from '../LeadGenCta.tsx';
import SeoContentBlock from '../SeoContentBlock.tsx';
import { Palmtree, Map, CalendarCheck, Sun, Star, CreditCard } from 'lucide-react';

const resortServices = [
  {
    id: '01',
    title: 'Direct Booking Campaigns',
    description: 'Reduce OTA commissions by driving highly targeted direct bookings through performance ads.',
    longDescription: 'Stop paying hefty commissions to travel aggregators. We build high-converting landing pages and run targeted ads to bring guests directly to your booking engine.',
    features: ['Performance Ads (Meta/Google)', 'Landing Page Optimization', 'Retargeting Funnels', 'OTA Dependency Reduction', 'Conversion Tracking'],
    icon: <CalendarCheck className="w-8 h-8" />
  },
  {
    id: '02',
    title: 'Destination Marketing',
    description: 'Sell the experience, not just the room. We create immersive content that highlights your location.',
    longDescription: 'Travelers buy into the destination first. Our content strategy focuses on the unique experiences, local attractions, and the pristine vibe of your resort.',
    features: ['Drone & Landscape Photography', 'Experience-Led Marketing', 'Travel Guide Content', 'Local SEO', 'Immersive Video Reels'],
    icon: <Map className="w-8 h-8" />
  },
  {
    id: '03',
    title: 'Guest Loyalty & CRM',
    description: 'Turn one-time visitors into lifelong guests with automated email marketing and loyalty programs.',
    longDescription: 'The cheapest booking is a repeat booking. We implement CRM solutions and email marketing to keep your resort top-of-mind for their next vacation.',
    features: ['Email Marketing Workflows', 'Post-Stay Surveys', 'Loyalty Program Promotion', 'Festive Offer Campaigns', 'WhatsApp Automation'],
    icon: <Palmtree className="w-8 h-8" />
  }
];

const resortFeatures: FeatureItem[] = [
  {
    title: "Hospitality Specialists",
    desc: "We solely focus on increasing RevPAR and direct bookings, understanding the unique metrics of the hospitality industry.",
    icon: <Sun className="w-8 h-8" />,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Premium Aesthetics",
    desc: "Your resort is beautiful; your marketing should be too. We ensure a premium brand identity across all touchpoints.",
    icon: <Star className="w-8 h-8" />,
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    title: "ROI Focused",
    desc: "We measure our success by the amount of revenue generated through direct channels, maximizing your profit margins.",
    icon: <CreditCard className="w-8 h-8" />,
    color: "bg-green-100 text-green-600"
  }
];

const ResortIndia = () => {
  return (
    <div className="page-transition">
      {/* The H1 is embedded within the title prop for SEO compliance */}
      <LandingHero
        themeColor="green"
        badgeText="Top Resort Marketers"
        title={
          <>
            EXPERT <span className="text-accent-red">RESORT</span><br />
            <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800">
              Resort Marketing Services
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 via-purple-500 to-brand-500 animate-gradient-x">
              in India
            </span>
          </>
        }
        description="Drive maximum direct bookings and elevate your resort's brand visibility across India. Our specialized hospitality marketing solutions use data-driven insights and stunning creatives to turn dreamers into actual guests for your premium property."
        location="India"
      />
      <div className="pt-16 lg:pt-24 bg-white">
        <Services
          customServices={resortServices}
          title={<><span className="text-brand-500">Resort & Hotel</span> <br />Marketing Services</>}
          subtitle="Tailored to increase direct bookings across India"
        />
      </div>

      <SeoContentBlock 
          mainHeading="The Only Resort Marketing Services in India Focused Entirely on Direct Bookings"
          introParagraph="India is home to some of the most breathtaking resorts, from the serene backwaters of Kerala to the majestic palaces of Rajasthan. Yet, the hospitality industry faces a massive challenge: dependency on Online Travel Agencies (OTAs) that eat up to 25% of gross revenue in commission fees. Our specialized Resort Marketing Services shift the balance of power back to property owners by building highly profitable direct-to-guest booking pipelines."
          sections={[
              {
                  heading: "Breaking Free from OTA Reliance & Building Brand Equity",
                  content: (
                      <>
                          <p>When a guest books through Agoda, MakeMyTrip, or Booking.com, they are the OTA's customer, not yours. They leave with no loyalty to your brand and you pay a massive premium to acquire them. We change this narrative by building heavily optimized, high-converting standalone landing pages wrapped around your property's unique booking engine.</p>
                          <br/>
                          <p>By aggressively running Performance Ads (Google Search, Meta Ads, and YouTube) targeting high-intent travelers actively looking for vacation stays, we bypass the middleman. We capture the traffic directly, allowing you to offer exclusive 'direct booking perks' (like free breakfast or spa credits) that cost you pennies compared to the 25% OTA commission.</p>
                      </>
                  )
              },
              {
                  heading: "Immersive Video Marketing & Destination Selling",
                  content: (
                      <p>Travelers don't just book a room; they book the sunset view, the infinity pool, and the morning breakfast spread. We deploy top-tier videographers to capture immersive drone footage, cinematic room tours, and lifestyle shoots that transport potential guests to your property before they even arrive. We then distribute these assets across Instagram Reels, YouTube Shorts, and Pinterest, turning views into severe wanderlust and, ultimately, confirmed reservations.</p>
                  )
              },
              {
                  heading: "Retention: Turning One-Time Guests into Lifelong Advocates",
                  content: (
                      <p>Acquiring a new guest is expensive; re-engaging an old one is cheap. We implement sophisticated CRM and email marketing automation for your resort. Once a guest checks out, they are entered into customized nurture sequences. We send them personalized anniversary trip offers, monsoon special packages, and early-bird discounts for their next stay. This lifecycle marketing approach dramatically increases your Annual Recurring Revenue (ARR) through repeat direct bookings.</p>
                  )
              }
          ]}
          bulletPoints={[
              "Massive reduction in OTA commissions (MakeMyTrip, Booking.com, Agoda).",
              "Performance-driven Google Ads engineered for lowest Cost per Acquisition (CPA).",
              "High-end resort photography, 4K Drone footage, & Instagram Reels strategy.",
              "Automated CRM retention workflows driving repeat guest visits via WhatsApp & Email."
          ]}
      />

      <WhyChooseUs
        customFeatures={resortFeatures}
        title={<>Why Premium Resorts <span className="text-brand-500">Partner With Us</span></>}
      />
      <Testimonials />
      <LeadGenCta />
    </div>
  );
};

export default ResortIndia;
