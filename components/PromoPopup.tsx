
import React, { useState, useEffect, useCallback } from 'react';
import { X, ArrowRight, Timer, Bell, Sparkles, Zap, ShieldCheck, Heart } from 'lucide-react';
import { nobleOffers, Offer } from '../data/offers';

const PromoPopup: React.FC<{ onBookClick: () => void }> = ({ onBookClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentOffer, setCurrentOffer] = useState<Offer | null>(null);
  const [hasShownThisSession, setHasShownThisSession] = useState(false);

  const findRelevantOffer = useCallback(() => {
    // Determine which section is currently most visible or page type
    const path = window.location.hash || '#home';
    let activeSection = path.replace('#', '') || 'home';

    // Context mapping for better relevancy
    if (activeSection.includes('implants')) activeSection = 'dental-implants-page';
    if (activeSection.includes('aligners') || activeSection.includes('invisalign')) activeSection = 'invisalign-page';
    
    // Fallback search in sections
    const sections = ['home', 'about', 'services', 'products', 'team', 'treatments'];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
          activeSection = id;
          break;
        }
      }
    }

    const offer = nobleOffers.find(o => o.targetSection.includes(activeSection)) || nobleOffers[3];
    return offer;
  }, []);

  useEffect(() => {
    if (hasShownThisSession) return;

    const timer = setTimeout(() => {
      const offer = findRelevantOffer();
      setCurrentOffer(offer);
      setIsVisible(true);
      setHasShownThisSession(true);
    }, 12000); // 12 seconds for better engagement

    return () => clearTimeout(timer);
  }, [hasShownThisSession, findRelevantOffer]);

  if (!isVisible || !currentOffer) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-end sm:items-center justify-center p-4 sm:p-6 pointer-events-none">
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm pointer-events-auto transition-opacity duration-700" onClick={() => setIsVisible(false)}></div>
      
      <div className={`relative w-full max-w-lg bg-white dark:bg-[#0F172A] rounded-[3rem] shadow-[0_32px_100px_-16px_rgba(0,0,0,0.5)] overflow-hidden pointer-events-auto transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) transform ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'}`}>
        
        {/* Animated Banner Header */}
        <div className={`h-48 relative overflow-hidden bg-gradient-to-br ${currentOffer.gradient}`}>
           <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
           <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/20 rounded-full blur-[80px] animate-pulse"></div>
           <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-2xl rounded-3xl flex items-center justify-center mb-4 border border-white/30 shadow-2xl relative">
                 <currentOffer.icon size={40} strokeWidth={2.5} />
                 <div className="absolute -top-2 -right-2 bg-yellow-400 text-black px-2 py-0.5 rounded-full text-[8px] font-black uppercase">HOT</div>
              </div>
              <div className="px-6 py-1.5 bg-black/20 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                 Noble Exclusive Benefit
              </div>
           </div>
        </div>

        {/* Close Button */}
        <button 
           onClick={() => setIsVisible(false)}
           className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-all z-[2010]"
        >
           <X size={20} />
        </button>

        {/* Body Content */}
        <div className="p-10 pt-8 text-center">
           <span className="text-blue-600 dark:text-cyan-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block animate-bounce">
             Limited Time Only
           </span>
           <h3 className="text-3xl font-black text-slate-900 dark:text-white leading-[1.1] mb-4 tracking-tighter">
             {currentOffer.title}
           </h3>
           <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8 font-medium px-4">
             {currentOffer.description}
           </p>

           {/* Coupon Interaction */}
           <div className="relative mb-10 group cursor-pointer" onClick={() => navigator.clipboard.writeText(currentOffer.code)}>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative flex items-center justify-between bg-slate-50 dark:bg-black/40 border border-dashed border-slate-300 dark:border-white/20 rounded-2xl p-5 overflow-hidden">
                 <div className="text-left">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Copy Code</p>
                    <p className="text-2xl font-black text-blue-600 dark:text-cyan-400 tracking-tighter group-hover:scale-105 transition-transform">{currentOffer.code}</p>
                 </div>
                 <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                    <Sparkles size={24} fill="currentColor" />
                 </div>
              </div>
           </div>

           {/* CTA */}
           <div className="space-y-6">
              <button 
                onClick={() => {
                   setIsVisible(false);
                   onBookClick();
                }}
                className="w-full py-5 bg-slate-900 dark:bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-blue-500/40 hover:-translate-y-1 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                 {currentOffer.cta} <ArrowRight size={18} strokeWidth={3} />
              </button>
              
              <div className="flex items-center justify-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
                 <div className="flex items-center gap-2">
                    <Timer size={14} className="text-amber-500" />
                    {currentOffer.expiry}
                 </div>
                 <div className="flex items-center gap-2">
                    <Bell size={14} className="text-blue-500" />
                    2 slots left today
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PromoPopup;
