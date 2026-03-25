
import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../kpmlogo.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', sectionId: 'home' },
    { name: 'Services', href: '/services', sectionId: 'services' },
    { name: 'About', href: '/about', sectionId: 'about' },
    { name: 'Blog', href: '/blog', sectionId: 'blog' },
    // { name: 'Portfolio', href: '/portfolio', sectionId: 'portfolio' },,
    // { name: 'Contact Us', href: '/contact', sectionId: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId: string) => {
    if (location.pathname === href) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-slate-900/10 py-5 backdrop-blur-sm'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e as any, '/', 'home')}
            className="flex items-center flex-shrink-0 cursor-pointer group"
          >
            <div className="relative">
              <img
                src={logo}
                alt="KPM Digital Solutions - The leading Real Estate and F&B Digital Marketing Agency in Mumbai"
                className="h-16 w-auto object-contain mr-3 transform group-hover:scale-110 transition-transform duration-300"
                fetchPriority="high"
                loading="eager"
                decoding="sync"
              />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-red rounded-full border-2 border-white animate-pulse"></div>
            </div>

          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.sectionId)}
                className={`text-sm font-medium transition-colors hover:text-brand-500 ${location.pathname === link.href ? 'text-brand-500' : 'text-slate-700'
                  }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="hidden lg:flex items-center space-x-4 pl-4 border-l border-slate-200">
              <a href="https://www.instagram.com/kpm_digital_solutions/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Instagram size={18} /></a>
              <a href="https://www.facebook.com/kpmdigitalsolutions/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Facebook size={18} /></a>
              <a href="https://in.linkedin.com/company/kpm-digital-solutions" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Linkedin size={18} /></a>
            </div>

            <Link
              to="/contact"
              onClick={(e) => handleNavClick(e, '/contact', 'contact')}
              className="px-5 py-2.5 rounded-full bg-brand-500 text-white text-sm font-bold shadow-lg shadow-brand-500/30 hover:bg-brand-600 transition-all transform hover:-translate-y-0.5 ml-2"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-800 hover:text-brand-500 focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-4 px-4 flex flex-col space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={(e) => {
                handleNavClick(e, link.href, link.sectionId);
                setIsOpen(false);
              }}
              className={`font-medium block py-2 border-b border-slate-50 last:border-0 ${location.pathname === link.href ? 'text-brand-500' : 'text-slate-700'
                }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="flex justify-center space-x-6 py-4">
            <a href="https://instagram.com/kpmdigitalsolutions" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Instagram size={22} /></a>
            <a href="https://facebook.com/kpmdigitalsolutions" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Facebook size={22} /></a>
            <a href="https://linkedin.com/company/kpmdigitalsolutions" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Linkedin size={22} /></a>
            <a href="https://twitter.com/kpmdigital" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-brand-500 transition-colors"><Twitter size={22} /></a>
          </div>

          <Link
            to="/contact"
            onClick={(e) => {
              handleNavClick(e, '/contact', 'contact');
              setIsOpen(false);
            }}
            className="block w-full text-center py-3 rounded-lg bg-brand-500 text-white font-bold"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
