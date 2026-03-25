import React, { useState } from 'react';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../logokpm.png';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/xvzwvzqw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email, "form-type": "newsletter-subscription" })
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

          {/* Brand Info */}
          <div>
            <div className="flex items-center mb-6">
              <img
                src={logo}
                alt="KPM Digital Solutions - The leading Real Estate and F&B Digital Marketing Agency in Mumbai"
                className="h-16 w-auto object-contain mr-3 brightness-0 invert"
              />
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Empowering businesses with innovative digital solutions. We turn ideas into reality through code, design, and strategy.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Instagram, href: 'https://instagram.com/kpmdigitalsolutions', label: 'Instagram' },
                { Icon: Facebook, href: 'https://facebook.com/kpmdigitalsolutions', label: 'Facebook' },
                { Icon: Linkedin, href: 'https://linkedin.com/company/kpmdigitalsolutions', label: 'LinkedIn' },
                { Icon: Twitter, href: 'https://twitter.com/kpmdigital', label: 'Twitter' }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white transition-all duration-300">
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-lg font-bold mb-6">Quick Links</p>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'About Us', path: '/about' },
                { name: 'Blog', path: '/blog' },
                { name: 'Sitemap', path: '/sitemap' },
                { name: 'Contact', path: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-slate-400 hover:text-brand-500 transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-lg font-bold mb-6">Services</p>
            <ul className="space-y-3">
              {['Web Development', 'App Development', 'SEO Marketing', 'Social Media', 'Brand Strategy'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-slate-400 hover:text-brand-500 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Locations */}
          <div>
            <p className="text-lg font-bold mb-6">Industry Experts</p>
            <ul className="space-y-3">
              {[
                { name: 'Real Estate Mumbai', path: '/real-estate-digital-marketing-mumbai' },
                { name: 'Restaurant Marketing Goa', path: '/restaurant-marketing-agency-goa' },
                { name: 'Resort Marketing India', path: '/resort-marketing-services-india' },
                { name: 'Digital Agency Palghar', path: '/digital-marketing-agency-palghar' },
                { name: 'Social Media Mumbai', path: '/social-media-marketing-mumbai' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-slate-400 hover:text-brand-500 transition-colors text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-lg font-bold mb-6">Stay Updated</p>
            <p className="text-slate-400 mb-4 text-sm">Subscribe to our newsletter for the latest digital trends.</p>

            {submitted ? (
              <div className="bg-brand-600/20 text-brand-400 px-4 py-3 rounded-lg text-sm font-medium border border-brand-500/30">
                Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-3">
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2.5 rounded-lg bg-brand-600 font-semibold hover:bg-brand-700 transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} KPM Digital Solutions. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-brand-500">Privacy Policy</a>
            <a href="#" className="hover:text-brand-500">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
