
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Heart, Shield, Activity, Droplets, Zap, Ruler, 
  Clock, Smartphone, AlertCircle, Sun, CheckCircle2, HeartPulse, Thermometer
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const PregnancyCarePage: React.FC<Props> = ({ onBack }) => {
  const [activeTrimester, setActiveTrimester] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const trimesterData = [
    { t: "1st Trimester", d: "0-13 Weeks", focus: "Diagnostics & Nausea Relief", desc: "Focus on acid neutralization from morning sickness. Emergency care only to protect fetus during organogenesis." },
    { t: "2nd Trimester", d: "14-27 Weeks", focus: "Active Treatment Window", desc: "Safest period for elective care like scaling and fillings. Placental stabilization allows for comfortable recline." },
    { t: "3rd Trimester", d: "28-40 Weeks", focus: "Comfort & Maintenance", desc: "Short visits, semi-reclined seating, and frequent breaks to ensure optimal maternal circulation." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <header className="mb-20">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-widest mb-6">
              <HeartPulse size={14} /> WHO-Aligned Prenatal Care
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              Serene <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-400">Prenatal Care.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
              Gentle dentistry from conception through baby's first birthday. 
              Safe X-rays, fetal-safe medication reconcilation, and ergonomic comfort.
            </p>
          </RevealOnScroll>
        </header>

        {/* TRIMESTER ROADMAP */}
        <section className="mb-32">
           <div className="grid md:grid-cols-3 gap-8">
              {trimesterData.map((item, i) => (
                <RevealOnScroll key={i} delay={i * 100}>
                   <div 
                      onClick={() => setActiveTrimester(i+1)}
                      className={`p-10 rounded-[3rem] border transition-all duration-500 cursor-pointer h-full flex flex-col ${activeTrimester === i+1 ? 'bg-white dark:bg-[#151b2b] border-rose-500 shadow-2xl scale-105' : 'bg-slate-50 dark:bg-black/20 border-transparent opacity-50'}`}
                   >
                      <div className="text-[10px] font-black uppercase text-rose-500 tracking-[0.2em] mb-4">{item.d}</div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">{item.t}</h3>
                      <div className="text-xs font-black uppercase text-slate-400 mb-6 flex items-center gap-2">
                        <Zap size={14} className="text-rose-400" /> {item.focus}
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium mb-10">{item.desc}</p>
                      <div className="mt-auto pt-6 border-t border-slate-100 dark:border-white/5 flex items-center gap-2 text-[10px] font-black text-rose-500 uppercase">
                         <Shield size={14} /> Fetal Safe Protocol
                      </div>
                   </div>
                </RevealOnScroll>
              ))}
           </div>
        </section>

        {/* COMFORT ENGINEERING */}
        <section className="mb-32 bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-[100px]"></div>
           <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative h-[300px] flex items-center justify-center">
                 <svg viewBox="0 0 320 180" className="w-full h-auto drop-shadow-xl">
                    <path d="M40,140 Q160,140 280,140" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity="0.1" />
                    <path d="M60,120 Q120,90 180,110 T280,120" fill="none" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" className="animate-pulse" />
                    <circle cx="280" cy="100" r="15" fill="#fff" opacity="0.9" />
                    <text x="140" y="160" fill="#fb7185" className="text-[10px] font-black uppercase tracking-widest" textAnchor="middle">15° Hip Tilt Protocol</text>
                 </svg>
              </div>
              <div>
                 <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Designed for Two.</h2>
                 <p className="text-slate-400 text-lg leading-relaxed mb-10">We use wedge pillows and semi-reclined seating to prevent supine hypotension, keeping circulation open for both mother and baby.</p>
                 <div className="space-y-4">
                    {["Left Hip Tilt Positioning", "Short 30-Min Sessions", "Blood Pressure Monitoring", "BPA-Free Materials"].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-rose-400">
                        <CheckCircle2 size={18} /> {item}
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        {/* CTA */}
        <div className="text-center">
           <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-8 tracking-tighter">Safety Spotlight.</h2>
           <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
             Untreated gum disease is linked to preterm birth. Our prenatal dentists coordinate directly with your obstetrician for a synchronized care plan.
           </p>
           <button className="px-12 py-5 bg-rose-600 text-white rounded-full font-black text-lg shadow-2xl shadow-rose-500/30 hover:scale-105 transition-transform">
              Book Prenatal Consult
           </button>
        </div>
      </div>
    </div>
  );
};

export default PregnancyCarePage;
