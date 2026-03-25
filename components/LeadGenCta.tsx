import React, { useState } from 'react';
import { MessageCircle, Mail, User, Phone, Briefcase } from 'lucide-react';

const LeadGenCta = () => {
    const [formState, setFormState] = useState({ name: '', phone: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await fetch('https://formspree.io/f/xvzwvzqw', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(formState)
            });
            if (response.ok) {
                setSubmitted(true);
                setFormState({ name: '', phone: '', email: '', message: '' });
                setTimeout(() => setSubmitted(false), 5000);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="py-24 bg-brand-50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-200 opacity-60 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-slate-200 opacity-50 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left side: Copy & WhatsApp */}
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight">
                            Ready to Escalate Your <br />
                            <span className="text-brand-500">Business Growth?</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
                            Don't wait for your competitors to take the lead. Reach out today for a free strategy audit. No commitments, just pure actionable insights tailored to your industry.
                        </p>

                        <div className="bg-white p-6 rounded-2xl shadow-xl shadow-brand-500/10 border border-slate-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Instant Response</p>
                                <p className="text-xl font-bold text-slate-900">Chat with us directly</p>
                            </div>
                            <a
                                href="https://wa.me/919326505645?text=Hi%20KPM%20Digital%20Solutions%2C%20I%20am%20interested%20in%20your%20services."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-16 h-16 bg-[#25D366] rounded-2xl shadow-lg shadow-[#25D366]/40 flex items-center justify-center hover:scale-105 transition-transform"
                            >
                                <MessageCircle className="w-8 h-8 text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Right side: Quick Form */}
                    <div className="lg:w-1/2 w-full">
                        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-100 rounded-bl-full -z-10 opacity-50 blur-2xl"></div>

                            <h3 className="text-2xl font-black text-slate-900 mb-2">Request a Callback</h3>
                            <p className="text-slate-500 text-sm mb-8 font-medium">Fill out the quick form below and our experts will reach out within 2 hours.</p>

                            {submitted ? (
                                <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900">Request Sent!</h4>
                                    <p className="text-slate-600">Our experts will contact you within 2 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <User className="h-5 w-5 text-slate-400" />
                                            </div>
                                            <input type="text" name="name" value={formState.name} onChange={e => setFormState({ ...formState, name: e.target.value })} className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="Your Name" required />
                                        </div>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Phone className="h-5 w-5 text-slate-400" />
                                            </div>
                                            <input type="tel" name="phone" value={formState.phone} onChange={e => setFormState({ ...formState, phone: e.target.value })} className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="Phone Number" required />
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input type="email" name="email" value={formState.email} onChange={e => setFormState({ ...formState, email: e.target.value })} className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" placeholder="Work Email" required />
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 pt-3 pointer-events-none">
                                            <Briefcase className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <textarea rows={3} name="message" value={formState.message} onChange={e => setFormState({ ...formState, message: e.target.value })} className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all resize-none" placeholder="How can we help you?" required></textarea>
                                    </div>

                                    <button type="submit" disabled={isSubmitting} className={`w-full text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform shadow-xl flex items-center justify-center space-x-2 ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 hover:-translate-y-1'}`}>
                                        <span>{isSubmitting ? 'Sending...' : 'Get Free Consultation'}</span>
                                    </button>
                                    <p className="text-center text-xs text-slate-400 mt-4">We respect your privacy. No spam ever.</p>
                                </form>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default LeadGenCta;
