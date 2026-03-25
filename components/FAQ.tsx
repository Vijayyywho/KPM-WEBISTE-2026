
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What industries do you specialize in?",
    answer: "While we work with brands across various sectors, we have deep expertise and a proven track record in the Real Estate and Food & Beverage (F&B) industries, helping them achieve massive growth through targeted digital strategies."
  },
  {
    question: "Where are your offices located?",
    answer: "Our primary offices are in Mumbai and Goa. We are also excited to announce that we are expanding to Pune very soon to better serve our growing client base in that region."
  },
  {
    question: "How long does it take to see results from digital marketing?",
    answer: "Results vary depending on the service. Performance marketing (Ads) can show results almost immediately, while SEO and brand building typically take 3-6 months to gain significant momentum. We provide monthly reports to track progress."
  },
  {
    question: "Do you offer custom packages for small businesses?",
    answer: "Yes, absolutely! We believe every business deserves to grow. We offer flexible, tailored packages designed to meet the specific needs and budgets of startups and SMEs without compromising on quality."
  },
  {
    question: "How do you integrate AI into your marketing services?",
    answer: "We use cutting-edge AI models like Gemini to automate content generation, analyze large datasets for market trends, and build intelligent chatbots. This allows us to work faster and provide more accurate, data-driven insights for your brand."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-50 text-brand-600 text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-4 h-4 mr-2" /> Got Questions?
          </div>
          <h2 className="text-4xl font-black text-slate-900">
            Frequently Asked <span className="text-brand-500">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl transition-all duration-300 ${
                openIndex === index ? 'border-brand-500 bg-brand-50/30 shadow-md' : 'border-slate-100 bg-white hover:border-slate-200 shadow-sm'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`text-lg font-bold ${openIndex === index ? 'text-brand-600' : 'text-slate-800'}`}>
                  {item.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-brand-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-slate-600 leading-relaxed font-medium">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
