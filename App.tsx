
import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import SEO from './components/SEO.tsx';

// Components for pages
const Hero = lazy(() => import('./components/Hero.tsx'));
const Services = lazy(() => import('./components/Services.tsx'));
const About = lazy(() => import('./components/About.tsx'));
const Process = lazy(() => import('./components/Process.tsx'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs.tsx'));
const Testimonials = lazy(() => import('./components/Testimonials.tsx'));
import LeadGenCta from './components/LeadGenCta.tsx'; // Keep standard
import SeoContentBlock from './components/SeoContentBlock.tsx'; // Keep standard
const AiMarketer = lazy(() => import('./components/AiMarketer.tsx'));
const Portfolio = lazy(() => import('./components/Portfolio.tsx'));
const Contact = lazy(() => import('./components/Contact.tsx'));
const Blog = lazy(() => import('./components/Blog.tsx'));
const RealEstateLeadGenBlog = lazy(() => import('./components/blog/RealEstateLeadGenBlog.tsx'));
const SellFlatsFasterBlog = lazy(() => import('./components/blog/SellFlatsFasterBlog.tsx'));
const RestaurantReelsBlog = lazy(() => import('./components/blog/RestaurantReelsBlog.tsx'));
const LocalSeoRealEstateBlog = lazy(() => import('./components/blog/LocalSeoRealEstateBlog.tsx'));
const RestaurantMistakesBlog = lazy(() => import('./components/blog/RestaurantMistakesBlog.tsx'));
const FacebookAdsRealEstateBlog = lazy(() => import('./components/blog/FacebookAdsRealEstateBlog.tsx'));
const RestaurantMarketingStrategyBlog = lazy(() => import('./components/blog/RestaurantMarketingStrategyBlog.tsx'));
const SocialMediaOrdersBlog = lazy(() => import('./components/blog/SocialMediaOrdersBlog.tsx'));
const ResortMarketingGoaBlog = lazy(() => import('./components/blog/ResortMarketingGoaBlog.tsx'));
const ResortSocialMediaBlog = lazy(() => import('./components/blog/ResortSocialMediaBlog.tsx'));
const Sitemap = lazy(() => import('./components/Sitemap.tsx'));

// New Home Specific Components
const Stats = lazy(() => import('./components/Stats.tsx'));
const AboutTeaser = lazy(() => import('./components/AboutTeaser.tsx'));
import HomeServicesTeaser from './components/HomeServicesTeaser.tsx'; // Keep standard

// Landing Pages
const RealEstateMumbai = lazy(() => import('./components/landing-pages/RealEstateMumbai.tsx'));
const RestaurantGoa = lazy(() => import('./components/landing-pages/RestaurantGoa.tsx'));
const ResortIndia = lazy(() => import('./components/landing-pages/ResortIndia.tsx'));
const DigitalMarketingPalghar = lazy(() => import('./components/landing-pages/DigitalMarketingPalghar.tsx'));
const SocialMediaMumbai = lazy(() => import('./components/landing-pages/SocialMediaMumbai.tsx'));

// Scroll to top utility on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Page Wrappers
const HomePage = () => (
  <div className="page-transition">
    <Hero />
    <Stats />
    <AboutTeaser />
    <HomeServicesTeaser />
    <div className="bg-slate-900 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-center text-white/50 font-bold uppercase tracking-widest text-sm mb-10">Trusted By Industry Giants</h3>
        <div className="flex flex-wrap justify-center gap-10 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
          {['ZOMATO', 'MAYFAIR', 'FERN HOTELS', 'PCPL', 'HARMAN'].map(l => (
            <span key={l} className="text-white text-2xl font-black">{l}</span>
          ))}
        </div>
      </div>
    </div>

    <SeoContentBlock
      mainHeading="The #1 Digital Marketing Agency Driving Real Business Growth"
      introParagraph="At KPM Digital Solutions, we go beyond vanity metrics. We don't just count likes or impressions; we engineer high-converting digital funnels that directly impact your bottom line. Whether you're a local startup looking to dominate SEO or a nation-wide brand requiring sophisticated Meta ad funnels, our data-backed approach guarantees measurable Return on Investment (ROI)."
      sections={[
        {
          heading: "Comprehensive Web & App Development",
          content: (
            <p>A beautiful website is useless if it doesn't convert. Our development team builds lightning-fast, highly responsive websites and mobile applications optimized for user experience (UX) and lead generation. From custom CMS integrations to full-scale e-commerce platforms, we ensure your digital storefront operates flawlessly 24/7, turning visitors into paying customers.</p>
          )
        },
        {
          heading: "Data-Driven Performance Marketing",
          content: (
            <p>Stop wasting your ad budget on guesswork. Our performance marketing specialists deploy highly targeted campaigns across Google Search, Instagram, Facebook, and LinkedIn. By leveraging sophisticated retargeting pixels, custom audience lookalikes, and dynamic creative optimization (DCO), we drastically lower your Cost-Per-Acquisition (CPA) while scaling your sales volume.</p>
          )
        },
        {
          heading: "Advanced SEO & Brand Strategy",
          content: (
            <p>Visibility is everything. If you aren't on the first page of Google, your competitors are capturing your market share. Our local and technical SEO strategies ensure your brand remains at the top of high-intent search queries. Coupled with our premium branding and social media curation, we don't just make you visible—we position you as the definitive market leader in your industry.</p>
          )
        }
      ]}
      bulletPoints={[
        "Custom Web & App Development using ultra-fast modern tech stacks.",
        "Aggressive Google & Meta Performance Marketing for lowest CPA.",
        "Dominant Technical & Local SEO to capture 'High-Intent' searches.",
        "Premium Social Media & Brand Identity curation."
      ]}
    />

    <Testimonials />
    <LeadGenCta />
  </div>
);

const ServicesPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <Services />
    <Process />
  </div>
);

const AboutPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <About />
    <WhyChooseUs />
    <Testimonials />
  </div>
);

const PortfolioPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <Portfolio />
  </div>
);

const AiToolsPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <AiMarketer />
  </div>
);

const BlogPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <Blog />
    <SeoContentBlock
      mainHeading="The #1 Digital Marketing Resource Hub"
      introParagraph="Stay ahead of the competition curve by subscribing to the KPM Digital Solutions growth blog. Our veteran performance marketing team reverse-engineers the algorithms behind massive multi-million rupee campaigns and breaks them down into actionable strategy playbooks for founders."
      sections={[
        {
          heading: "In-Depth Case Studies & Analytics",
          content: <p>We don't deal in fluffed-up marketing theory. Every article dissects raw CPA maps, lead velocity conversions, and ROAS multipliers that our internal teams use to build scalable ad infrastructure.</p>
        }
      ]}
      bulletPoints={[
        "Real Estate Lead Generation Playbooks",
        "Restaurant Franchise Viral Content Strategies",
        "Technical SEO Site Auditing Masterclasses"
      ]}
    />
    <LeadGenCta />
  </div>
);

const ContactPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <Contact />
  </div>
);

const SitemapPage = () => (
  <div className="page-transition pt-16 lg:pt-24">
    <Sitemap />
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 flex flex-col">
          <SEO />
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-brand-500 animate-spin shadow-lg"></div>
                  <p className="mt-4 text-slate-500 font-bold tracking-widest uppercase text-xs animate-pulse">Loading Experience</p>
                </div>
              </div>
            }>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/ai-tools" element={<AiToolsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/real-estate-lead-generation-mumbai" element={<RealEstateLeadGenBlog />} />
                <Route path="/blog/sell-flats-faster-digital-marketing" element={<SellFlatsFasterBlog />} />
                <Route path="/blog/increase-restaurant-footfall-instagram" element={<RestaurantReelsBlog />} />
                <Route path="/blog/local-seo-real-estate-mumbai" element={<LocalSeoRealEstateBlog />} />
                <Route path="/blog/restaurant-marketing-mistakes" element={<RestaurantMistakesBlog />} />
                <Route path="/blog/facebook-ads-real-estate-leads" element={<FacebookAdsRealEstateBlog />} />
                <Route path="/blog/restaurant-marketing-strategy-2026" element={<RestaurantMarketingStrategyBlog />} />
                <Route path="/blog/get-more-orders-social-media" element={<SocialMediaOrdersBlog />} />
                <Route path="/blog/resort-marketing-strategy-goa-2026" element={<ResortMarketingGoaBlog />} />
                <Route path="/blog/increase-resort-bookings-social-media" element={<ResortSocialMediaBlog />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* Landing Pages */}
                <Route path="/real-estate-digital-marketing-mumbai" element={<RealEstateMumbai />} />
                <Route path="/restaurant-marketing-agency-goa" element={<RestaurantGoa />} />
                <Route path="/resort-marketing-services-india" element={<ResortIndia />} />
                <Route path="/digital-marketing-agency-palghar" element={<DigitalMarketingPalghar />} />
                <Route path="/social-media-marketing-mumbai" element={<SocialMediaMumbai />} />
                <Route path="/sitemap" element={<SitemapPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
