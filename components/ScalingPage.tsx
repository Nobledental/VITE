
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Shield, Zap, Activity, Clock, Droplets, 
  CheckCircle2, Sparkles, Smile, Info, AlertTriangle, ScanLine, Microscope
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const ScalingPage: React.FC<Props> = ({ onBack }) => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stages = [
    { title: "Healthy Tissue", desc: "Firm, pink gums. Zero bleeding. Bone levels optimal.", color: "bg-green-500" },
    { title: "Gingivitis", desc: "Swelling and redness. Bleeding on brushing. Fully reversible.", color: "bg-amber-500" },
    { title: "Periodontitis", desc: "Infection reaches bone. Pockets form. Calculus under gumline.", color: "bg-red-500" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <header className="mb-20">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-widest mb-6">
              <Sparkles size={14} /> EMS AirFlow® Certified Practice
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              Deep Cleanse <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">to the Roots.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
              Guided Biofilm Therapy (GBT) removes calculus and stains using heated ultrasonic waves, restoring gum health painlessly.
            </p>
          </RevealOnScroll>
        </header>

        {/* PROGRESSION MODEL */}
        <section className="mb-32">
          <div className="bg-white dark:bg-[#151b2b] rounded-[3rem] p-8 md:p-16 shadow-2xl border border-slate-100 dark:border-white/5 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">The Progression Curve</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium">
                  Watch how biofilm transforms into calculus. Regular professional intervention is required every 6 months to reset your biological clock.
                </p>
                <div className="space-y-3">
                   {stages.map((s, i) => (
                     <div 
                        key={i}
                        onMouseEnter={() => setActiveStage(i)}
                        className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${activeStage === i ? 'bg-slate-50 dark:bg-black/40 border-cyan-500 shadow-xl' : 'bg-transparent border-transparent opacity-60'}`}
                     >
                        <div className="flex items-center gap-4">
                           <div className={`w-3 h-3 rounded-full ${s.color}`}></div>
                           <h4 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">{s.title}</h4>
                        </div>
                        <p className={`text-sm text-slate-500 dark:text-slate-400 mt-2 transition-all ${activeStage === i ? 'block' : 'hidden'}`}>{s.desc}</p>
                     </div>
                   ))}
                </div>
             </div>
             <div className="relative h-[400px] bg-slate-50 dark:bg-black/30 rounded-[3rem] flex flex-col items-center justify-center p-12 overflow-hidden">
                <svg viewBox="0 0 200 160" className="w-full h-auto drop-shadow-2xl">
                    <path 
                        d="M20,140 Q100,130 180,140 L180,160 L20,160 Z" 
                        fill={activeStage > 1 ? "#94a3b8" : "#cbd5e1"} 
                        transform={`translate(0, ${activeStage * 8})`}
                        className="transition-all duration-500"
                    />
                    <path d="M60,60 Q100,20 140,60 L150,130 Q100,150 50,130 Z" fill="#fff" />
                    <path 
                        d="M20,110 Q100,100 180,110 L180,140 L20,140 Z" 
                        fill={activeStage === 0 ? "#fda4af" : activeStage === 1 ? "#f43f5e" : "#9f1239"} 
                        transform={`translate(0, ${activeStage * 6})`}
                        className="transition-all duration-500"
                    />
                </svg>
                <div className="absolute bottom-8 text-[10px] font-black uppercase text-cyan-500 tracking-[0.3em] animate-pulse">Bio-Progression Simulation</div>
             </div>
          </div>
        </section>

        {/* CLINICAL DATA */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px]"></div>
           <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Guided Biofilm Therapy.</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-10">We disclosure plaque with purple dye to visualize every missed area before removal, ensuring 100% decontamination.</p>
                <div className="grid grid-cols-2 gap-6">
                   {[
                     { icon: Droplets, label: "Heated Water" },
                     { icon: Zap, label: "Piezon No-Pain" },
                     { icon: Shield, label: "Soft Tissue Safe" },
                     { icon: Clock, label: "2x Faster Finish" }
                   ].map((item, i) => (
                     <div key={i} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-cyan-400 border border-white/10">
                           <item.icon size={20} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-200">{item.label}</span>
                     </div>
                   ))}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-[2.5rem] p-12 border border-white/10 text-center">
                 <h4 className="text-xl font-bold mb-4">Total Reset.</h4>
                 <p className="text-slate-400 text-sm mb-8">Clinical data shows professional scaling reduces cardiovascular risk by 20% over 5 years.</p>
                 <button className="w-full py-4 bg-cyan-600 text-white rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-transform">
                    Book Deep Clean
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ScalingPage;
