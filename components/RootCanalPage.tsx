
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Shield, Zap, Activity, Clock, Ruler, Microscope, 
  CheckCircle2, Play, Sparkles, Droplets, Heart, AlertCircle, ScanLine
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const RootCanalPage: React.FC<Props> = ({ onBack }) => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const steps = [
    { title: "CBCT Navigation", icon: ScanLine, desc: "3D nerve and root mapping for zero-guess access." },
    { title: "Zeiss Magnification", icon: Microscope, desc: "Locating microscopic MB2 canals under 25x zoom." },
    { title: "Laser Disinfection", icon: Sparkles, desc: "Removing 99.9% of bacteria using activated Er:YAG lasers." },
    { title: "Bioceramic Seal", icon: Droplets, desc: "Advanced biological filling that bonds to the tooth structure." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <header className="mb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-widest mb-6">
              <Microscope size={14} /> Global Endodontic Forum Member
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              Painless <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-400">Micro-RCT.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg font-medium leading-relaxed mb-10">
              Quiet the pain in one visit. We use digital anesthesia and Zeiss microscopic precision to save infected teeth comfortably.
            </p>
            <div className="flex gap-4">
              <button className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-500/30 hover:scale-105 transition-transform">
                Book Instant Relief
              </button>
            </div>
          </div>
          
          <div className="relative h-[450px] bg-slate-100 dark:bg-slate-900/50 rounded-[3rem] border border-slate-100 dark:border-white/5 flex items-center justify-center p-12 overflow-hidden shadow-2xl">
             {/* Realistic SVG animation of laser disinfection */}
             <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <path d="M60,40 Q100,20 140,40 L150,150 Q100,180 50,150 Z" fill="#fff" opacity="0.8" />
                <path d="M90,70 Q100,60 110,70 L115,130 Q100,140 85,130 Z" fill="#E2E8F0" />
                {/* Laser Ray */}
                <line x1="100" y1="20" x2="100" y2="120" stroke="#3b82f6" strokeWidth="4" strokeDasharray="5,5" className="animate-[pulse_1s_infinite]" />
                <circle cx="100" cy="120" r="10" fill="#3b82f6" className="animate-ping" />
             </svg>
             <div className="absolute bottom-8 text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Laser Activation Logic v4.1</div>
          </div>
        </header>

        {/* TECH GRID */}
        <section className="mb-32">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
                <div className="p-8 bg-white dark:bg-[#151b2b] rounded-3xl border border-slate-100 dark:border-white/5 shadow-lg h-full group hover:border-blue-500/30 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-cyan-400 mb-6">
                    <s.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{s.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{s.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* CLINICAL DATA */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]"></div>
           <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-8">99.2% Success Rate.</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-10">Our endodontic team monitors every case through CBCT at 6 and 12-month intervals to ensure complete biological healing of the periapical tissue.</p>
                <div className="space-y-4">
                  {[
                    "Single-Visit Completion (45 Mins)",
                    "Digital Anesthesia (Zero Stings)",
                    "Post-op Care Hotline 24/7"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-blue-400">
                      <CheckCircle2 size={18} /> {benefit}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-[2.5rem] p-10 border border-white/10">
                 <div className="text-center">
                    <div className="text-5xl font-black mb-2">3200+</div>
                    <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Micro-RCTs Delivered</div>
                 </div>
                 <div className="mt-10 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[99%] bg-gradient-to-r from-blue-500 to-teal-400"></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RootCanalPage;
