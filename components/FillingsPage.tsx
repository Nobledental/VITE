
import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, Shield, Zap, Sparkles, Layers, ShieldCheck, 
  Droplets, Microscope, Clock, Check, Ruler, Eye, Info,
  Search, Sun, Heart, Award
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const FillingsPage: React.FC<Props> = ({ onBack }) => {
  const [activeLayer, setActiveLayer] = useState(0); // 0: Cavity, 1: Dentin, 2: Enamel, 3: Polished
  const [isCuring, setIsCuring] = useState(false);
  const [compareValue, setCompareValue] = useState(50);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCure = () => {
    setIsCuring(true);
    setTimeout(() => {
      setIsCuring(false);
      if (activeLayer < 3) setActiveLayer(prev => prev + 1);
    }, 1500);
  };

  const layers = [
    { title: "Clean Cavity", desc: "Decay removed using selective excavation. Minimal tooth loss.", color: "bg-slate-200 dark:bg-slate-700" },
    { title: "Bioactive Dentin", desc: "Dentin substitute mimics the tooth's inner core flexibility.", color: "bg-[#FFD9A0]" },
    { title: "Nano-Hybrid Enamel", desc: "Outer shell provides 1200MPa strength and high wear resistance.", color: "bg-[#FDF6E3]" },
    { title: "Biomimetic Finish", desc: "Polished to 0.1 microns for a plaque-resistant, mirror finish.", color: "bg-white" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden">
      
      {/* Hero Section */}
      <div className="relative min-h-[75vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Dental Restorations" 
            className="w-full h-full object-cover opacity-60 dark:opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1019] via-[#0B1019]/80 to-transparent z-10"></div>
          {/* Animated bokeh light */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"></div>
        </div>

        <div className="absolute top-24 left-6 z-30">
          <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all text-xs font-bold uppercase tracking-widest group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-10">
          <RevealOnScroll>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-bold text-[10px] uppercase tracking-widest mb-6 backdrop-blur-md">
                <Sparkles size={12} /> Biomimetic Restorations
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                Invisible <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Dental Fillings.</span>
              </h1>
              <p className="text-lg text-slate-300 mb-10 font-light leading-relaxed">
                We don't just fill holes; we rebuild natural anatomy. 
                Using Ivoclar ceramic composites and CAD/CAM protocols, 
                our restorations are indistinguishable from real teeth.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button onClick={() => document.getElementById('layer-engine')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-600/40 hover:scale-105 transition-transform flex items-center gap-2">
                  <Layers size={18} /> Explore The Technology
                </button>
                <div className="flex items-center gap-6 text-white/70 ml-2">
                   <div className="flex flex-col">
                      <span className="text-xl font-bold text-white">12yr+</span>
                      <span className="text-[10px] uppercase tracking-widest font-bold">Avg Longevity</span>
                   </div>
                   <div className="w-px h-8 bg-white/20"></div>
                   <div className="flex flex-col">
                      <span className="text-xl font-bold text-white">0.1μ</span>
                      <span className="text-[10px] uppercase tracking-widest font-bold">Polish Smoothness</span>
                   </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">

        {/* INTERACTIVE COMPARISON SLIDER */}
        <section>
            <div className="text-center mb-16">
                <h2 className="text-blue-600 dark:text-cyan-400 font-bold tracking-widest text-xs uppercase mb-4">The Evolution</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Amalgam vs. Biomimetic</h3>
            </div>

            <div className="relative max-w-4xl mx-auto aspect-[16/9] rounded-[2.5rem] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl group">
                {/* Silver Side */}
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1593059812632-d74676be9a2c?auto=format&fit=crop&q=80&w=1200" alt="Old Silver" className="w-full h-full object-cover grayscale brightness-50" />
                    <div className="absolute top-6 left-6 bg-black/40 backdrop-blur px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-widest">Metal Amalgam (Old)</div>
                </div>

                {/* Composite Side */}
                <div className="absolute inset-0 transition-all duration-100 ease-out overflow-hidden" style={{ width: `${compareValue}%` }}>
                    <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200" alt="New Composite" className="absolute top-0 left-0 w-[1000px] max-w-none h-full object-cover" />
                    <div className="absolute top-6 left-6 bg-blue-600 px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-widest whitespace-nowrap">Nano-Ceramic (Noble)</div>
                </div>

                {/* Slider Handle */}
                <div className="absolute top-0 bottom-0 w-1 bg-white z-20 cursor-ew-resize" style={{ left: `${compareValue}%` }}>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center text-blue-600">
                        <ArrowLeft size={16} />
                        <ArrowLeft size={16} className="rotate-180 -ml-1" />
                    </div>
                </div>
                
                <input 
                    type="range" min="0" max="100" value={compareValue} 
                    onChange={(e) => setCompareValue(parseInt(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 z-30 cursor-ew-resize"
                />
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                <div className="p-6 bg-slate-100 dark:bg-white/5 rounded-3xl">
                    <h4 className="font-bold text-red-500 mb-2">Old Tech Problems</h4>
                    <p className="text-sm text-slate-500">Metal expands/contracts, causing micro-cracks in the tooth. Requires removal of healthy tooth structure.</p>
                </div>
                <div className="p-6 bg-blue-50 dark:bg-blue-900/10 rounded-3xl">
                    <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-2">Our Solution</h4>
                    <p className="text-sm text-slate-500">Biomimetic layers bond chemically to the tooth, strengthening the wall and preventing future fractures.</p>
                </div>
            </div>
        </section>

        {/* BIOMIMETIC LAYERING ENGINE */}
        <section id="layer-engine" className="scroll-mt-32">
            <div className="bg-white dark:bg-[#151b2b] rounded-[3rem] p-8 md:p-16 shadow-2xl border border-slate-100 dark:border-white/5">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-blue-600 dark:text-cyan-400 font-bold tracking-widest text-[10px] uppercase mb-4 block">Interactive Demo</span>
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Layered Bio-Reconstruction</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                            A great filling is like a mini work of art. We use <strong>Incremental Layering</strong> to control stress and mimic different densities of a real tooth.
                        </p>

                        <div className="space-y-4">
                            {layers.map((layer, idx) => (
                                <div 
                                    key={idx}
                                    className={`p-5 rounded-2xl border transition-all cursor-default ${activeLayer === idx ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500' : 'bg-transparent border-slate-100 dark:border-white/5 opacity-50'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${activeLayer === idx ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                                            {idx + 1}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white">{layer.title}</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{layer.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button 
                            onClick={handleCure}
                            disabled={isCuring || activeLayer === 3}
                            className="mt-10 w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                        >
                            {isCuring ? <Zap size={20} className="animate-pulse" /> : <Sun size={20} />}
                            {activeLayer === 3 ? "Restoration Complete" : isCuring ? "Curing Material..." : "Apply Next Layer & Cure"}
                        </button>
                    </div>

                    {/* Realistic SVG Tooth Model */}
                    <div className="relative aspect-square bg-slate-50 dark:bg-black/40 rounded-[3rem] border border-slate-100 dark:border-white/5 flex items-center justify-center p-12 overflow-hidden">
                        {/* Blue Light Pulse */}
                        {isCuring && (
                            <div className="absolute inset-0 bg-blue-500/20 animate-pulse z-20 flex items-center justify-center">
                                <div className="w-full h-2 bg-blue-400 blur-md animate-[scan_1.5s_linear_infinite]"></div>
                            </div>
                        )}

                        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                            {/* Main Tooth Body */}
                            <path d="M40,60 Q100,20 160,60 L170,160 Q100,190 30,160 Z" fill="#FDF6E3" stroke="#E5DDC0" strokeWidth="2" />
                            
                            {/* Cavity Area */}
                            <path d="M70,80 Q100,60 130,80 L140,130 Q100,150 60,130 Z" fill="#E2E8F0" className="dark:fill-slate-800" />
                            
                            {/* Dentin Layer (1) */}
                            {activeLayer >= 1 && (
                                <path d="M70,105 Q100,90 130,105 L135,130 Q100,150 65,130 Z" fill="#FFD9A0" className="animate-in fade-in zoom-in duration-700" />
                            )}
                            
                            {/* Enamel Layer (2) */}
                            {activeLayer >= 2 && (
                                <path d="M70,80 Q100,60 130,80 L135,105 Q100,90 65,105 Z" fill="#FFFFFF" fillOpacity="0.8" className="animate-in slide-in-from-top duration-700" />
                            )}

                            {/* Gloss Layer (3) */}
                            {activeLayer >= 3 && (
                                <g className="animate-in fade-in duration-1000">
                                    <path d="M85,75 Q100,65 115,75" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
                                    <circle cx="100" cy="100" r="40" fill="url(#glossGradient)" />
                                </g>
                            )}

                            <defs>
                                <radialGradient id="glossGradient">
                                    <stop offset="0%" stopColor="white" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                                </radialGradient>
                            </defs>
                        </svg>

                        <div className="absolute bottom-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                            Biomimetic Model v2.4
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* ISOLATION PROTOCOL */}
        <section className="grid lg:grid-cols-2 gap-20 items-center">
            <RevealOnScroll>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                    <ShieldCheck size={12} /> Clinical Excellence
                </div>
                <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">The Rubber Dam Standard</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                    Most fillings fail because of saliva contamination. At Noble Dental, we use a <strong>Rubber Dam</strong> to isolate the tooth, ensuring a 100% dry surgical field. This increases bond strength by up to <strong>300%</strong>.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { icon: Droplets, text: "Zero Moisture" },
                        { icon: Shield, text: "Protects Airway" },
                        { icon: Eye, text: "Better Visibility" },
                        { icon: Clock, text: "Fewer Failures" }
                    ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 p-4 bg-white dark:bg-[#151b2b] rounded-2xl border border-slate-100 dark:border-white/5">
                            <item.icon size={18} className="text-blue-500" />
                            <span className="font-bold text-slate-700 dark:text-slate-300">{item.text}</span>
                        </li>
                    ))}
                </ul>
            </RevealOnScroll>

            <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[3rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
                <img 
                    src="https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&q=80&w=1000" 
                    alt="Precision Isolation" 
                    className="relative rounded-[2.5rem] shadow-2xl border-2 border-white dark:border-slate-800"
                />
                <div className="absolute bottom-6 right-6 bg-white dark:bg-black/80 backdrop-blur-md p-4 rounded-2xl shadow-xl">
                    <p className="text-xs font-black text-blue-600 dark:text-cyan-400 uppercase tracking-widest">Noble Protocol #04</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Strict Isolation Field</p>
                </div>
            </div>
        </section>

        {/* MATERIAL LIBRARY */}
        <section>
            <div className="text-center mb-16">
                <h2 className="text-blue-600 dark:text-cyan-400 font-bold tracking-widest text-xs uppercase mb-4">Material Library</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">World-Class Partner Labs</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { 
                        brand: "Ivoclar Vivadent", 
                        product: "Tetric N-Line", 
                        origin: "Liechtenstein",
                        desc: "High-translucency ceramic composite with excellent 'chameleon' blending properties.",
                        features: ["Nano-Hybrid", "High Stress Load", "Gloss Stable"],
                        color: "from-blue-500 to-indigo-600"
                    },
                    { 
                        brand: "GC Japan", 
                        product: "Fuji IX GP Extra", 
                        origin: "Japan",
                        desc: "Bioactive Glass Ionomer that releases Fluoride to prevent secondary decay.",
                        features: ["Fluoride Release", "Self-Adhesive", "Biocompatible"],
                        color: "from-cyan-500 to-teal-600"
                    }
                ].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-[#151b2b] p-8 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all group overflow-hidden relative">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-5 rounded-bl-full group-hover:scale-150 transition-transform duration-700`}></div>
                        
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white">{item.brand}</h4>
                                <p className="text-blue-600 font-bold text-sm">{item.product}</p>
                            </div>
                            <div className="text-[10px] font-black uppercase text-slate-400 border border-slate-200 dark:border-white/10 px-2 py-1 rounded-full">{item.origin}</div>
                        </div>

                        <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">{item.desc}</p>

                        <div className="flex flex-wrap gap-2">
                            {item.features.map((feat, idx) => (
                                <span key={idx} className="text-[10px] font-bold bg-slate-50 dark:bg-black/20 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-full border border-slate-100 dark:border-white/5">{feat}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>

      </div>

      {/* CTA Footer */}
      <div className="bg-blue-600 py-16 text-center text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="max-w-4xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Rebuild your tooth today.</h2>
            <p className="text-blue-100 text-lg mb-10">Save your natural tooth with painless, invisible restorations starting from ₹2,800.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="#contact" className="bg-white text-blue-600 px-10 py-5 rounded-full font-black text-lg hover:shadow-2xl hover:scale-105 transition-transform shadow-lg">
                    Book Treatment
                </a>
                <a href="https://wa.me/918610425342" className="bg-blue-700 text-white px-10 py-5 rounded-full font-black text-lg hover:bg-blue-800 transition-colors border border-blue-500">
                    WhatsApp Triage
                </a>
            </div>
         </div>
      </div>
    </div>
  );
};

export default FillingsPage;
