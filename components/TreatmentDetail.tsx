import React, { useEffect } from 'react';
import { TreatmentData } from '../data/treatments';
import { ArrowLeft, CheckCircle2, ChevronDown, Calendar, ArrowRight } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  treatment: TreatmentData;
  onBack: () => void;
}

const TreatmentDetail: React.FC<Props> = ({ treatment, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [treatment]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans">
      {/* Hero Section with Parallax Feel */}
      <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={treatment.heroImage} 
            alt={treatment.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1019] via-[#0B1019]/60 to-transparent"></div>
        </div>

        {/* Back Button */}
        <div className="absolute top-28 left-4 md:left-8 z-20">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all text-sm font-bold uppercase tracking-wider group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-10">
          <div className="max-w-7xl mx-auto">
            <RevealOnScroll>
              <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                {treatment.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                {treatment.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl font-light">
                {treatment.subtitle}
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview Card */}
            <RevealOnScroll className="bg-white dark:bg-[#151b2b] rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-white/5">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Overview</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg mb-8">
                {treatment.longDescription}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {treatment.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle2 size={14} className="text-green-500" />
                    </div>
                    <span className="text-slate-700 dark:text-slate-200 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            {/* Process Timeline */}
            <RevealOnScroll className="bg-white dark:bg-[#151b2b] rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-white/5">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Treatment Process</h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {treatment.process.map((step, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#151b2b] bg-slate-200 dark:bg-slate-700 group-hover:bg-blue-600 transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow">
                      <span className="text-xs font-bold text-slate-600 dark:text-white group-hover:text-white">{idx + 1}</span>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300">
                       <h3 className="font-bold text-slate-900 dark:text-white mb-1">{step.title}</h3>
                       <p className="text-sm text-slate-500 dark:text-slate-400">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            {/* FAQ Accordion */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 px-2">Common Questions</h2>
              {treatment.faqs.map((faq, idx) => (
                <RevealOnScroll key={idx} delay={idx * 50}>
                  <details className="group bg-white dark:bg-[#151b2b] rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{faq.q}</span>
                      <span className="transition group-open:rotate-180">
                        <ChevronDown size={20} className="text-slate-400" />
                      </span>
                    </summary>
                    <div className="text-slate-600 dark:text-slate-400 px-6 pb-6 pt-0 leading-relaxed border-t border-slate-100 dark:border-white/5 mt-2">
                      {faq.a}
                    </div>
                  </details>
                </RevealOnScroll>
              ))}
            </div>

          </div>

          {/* Sidebar / Sticky Info */}
          <div className="lg:col-span-1">
             <div className="sticky top-24 space-y-6">
                
                {/* Stats Card */}
                <div className="bg-white dark:bg-[#151b2b] rounded-3xl p-6 shadow-xl border border-slate-100 dark:border-white/5">
                   <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Quick Facts</h3>
                   <div className="space-y-6">
                      {treatment.stats.map((stat, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                             <stat.icon size={24} />
                           </div>
                           <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">{stat.label}</div>
                              <div className="text-lg font-bold text-slate-900 dark:text-white">{stat.value}</div>
                           </div>
                        </div>
                      ))}
                   </div>
                   
                   <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5">
                      <a href="#contact" className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] transition-all">
                         <Calendar size={18} /> Book Consultation
                      </a>
                   </div>
                </div>

                {/* Assistance Card */}
                <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-6 text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                   <h3 className="text-lg font-bold mb-2 relative z-10">Need a Second Opinion?</h3>
                   <p className="text-indigo-200 text-sm mb-4 relative z-10">Send us your X-rays on WhatsApp for a quick initial assessment.</p>
                   <a href="https://wa.me/918610425342" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-white border-b border-white/30 pb-1 hover:border-white transition-colors relative z-10">
                      Chat with Dr. Dhivakaran <ArrowRight size={14} />
                   </a>
                </div>

             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TreatmentDetail;
