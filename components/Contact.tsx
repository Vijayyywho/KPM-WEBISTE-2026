import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Coffee, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace with your actual Formspree endpoint
      const response = await fetch('https://formspree.io/f/xvzwvzqw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formState)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormState({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        console.error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden scroll-mt-28">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
            Let's meet up for a <span className="text-brand-500">COFFEE</span> <br />
            and talk about <span className="text-accent-red">Business Growth</span>
          </h2>
          <div className="flex justify-center text-brand-600">
            <Coffee size={48} className="animate-bounce" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Contact Info Card */}
          <div className="bg-brand-500 rounded-3xl p-10 text-white shadow-2xl transform lg:rotate-1 hover:rotate-0 transition-all duration-500">
            <h3 className="text-2xl font-bold mb-8">Contact Information</h3>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-lg font-bold opacity-90">Our Office</p>
                  <p className="text-white/90 leading-relaxed">
                    Office No 309, Solitaire Business Park,<br />
                    Near Jivan Vikas High School,<br />
                    Palghar 401404
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-lg font-bold opacity-90">Call Us</p>
                  <p className="text-white/90">+91 9326505645</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-lg font-bold opacity-90">Email Us</p>
                  <p className="text-white/90">info@kpmdigitalsolutions.in</p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/20">
                <p className="text-lg font-bold opacity-90 mb-4">Follow Us</p>
                <div className="flex space-x-4">
                  {[
                    { Icon: Instagram, href: 'https://instagram.com/kpmdigitalsolutions', label: 'Instagram' },
                    { Icon: Facebook, href: 'https://facebook.com/kpmdigitalsolutions', label: 'Facebook' },
                    { Icon: Linkedin, href: 'https://linkedin.com/company/kpmdigitalsolutions', label: 'LinkedIn' },
                    { Icon: Twitter, href: 'https://twitter.com/kpmdigital', label: 'Twitter' }
                  ].map((social, i) => (
                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-brand-600 transition-all duration-300">
                      <social.Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/20 text-center">
              <p className="font-medium text-white/80">Serving Clients Globally</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-lg">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Send className="w-10 h-10" />
                </div>
                <p className="text-2xl font-bold text-slate-900">Message Sent!</p>
                <p className="text-slate-600">We'll prepare the coffee. See you soon!</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-brand-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all h-32 resize-none"
                    placeholder="I want to grow my business..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center transition-all transform active:scale-95 ${isSubmitting ? 'bg-slate-400' : 'bg-slate-900 hover:bg-brand-500 shadow-xl hover:shadow-brand-500/40'
                    }`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-[400px] mt-20 relative z-10 grayscale hover:grayscale-0 transition-all duration-500">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4042.0703970019!2d72.76157124049664!3d19.713652931855787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be71d9b4e1e07dd%3A0xddaafd7a3e3c7e01!2sPark%20Solitaire%20Lifespaces%20LLP!5e1!3m2!1sen!2sin!4v1767698240316!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="shadow-inner"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;