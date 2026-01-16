
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Clock, Calendar, CheckCircle2, Shield, AlertCircle, Sparkles, Smile, Zap, ChevronRight, Play } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const BracesPage: React.FC<Props> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeStage, setActiveStage] = useState(0);

  const journeyStages = [
    { title: "Bonding", month: "Month 0", desc: "Brackets adhered, wires placed. Expect 3 days of soreness." },
    { title: "Alignment", month: "Month 1-6", desc: "Light wires unravel crowding. Teeth get noticeably straighter." },
    { title: "Bite Correction", month: "Month 7-14", desc: "Elastics/springs fix overbite or underbite. Jaw harmony achieved." },
    { title: "Detailing", month: "Month 15-20", desc: "Fine-tuning individual tooth positions for the perfect smile arc." },
    { title: "Retention", month: "Month 21-24", desc: "Braces off! Retainers placed to lock in your new smile for life." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden">
      
      {/* Hero Section */}
      <div className="relative min-h-[85vh] w-full flex items-center bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-[#0f172a] overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="absolute top-24 left-6 z-30">
             <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-md border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-white transition-all text-xs font-bold uppercase tracking-widest group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
             </button>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-20">
           
           <div className="order-2 lg:order-1">
              <RevealOnScroll>
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold text-[10px] uppercase tracking-widest mb-6 border border-blue-200 dark:border-blue-800">
                    <Sparkles size={12} /> Digital Orthodontics
                 </div>
                 <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tight">
                    Braces backed by <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400">Biomechanics.</span>
                 </h1>
                 <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 font-light leading-relaxed max-w-lg">
                    We combine CBCT jaw analysis, growth forecasting, and smart wires to create smiles that fit your face perfectly.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4">
                    <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
                       Book Consultation
                    </button>
                    <button className="px-8 py-4 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-full font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/20 transition-colors flex items-center gap-2 justify-center">
                       <Play size={18} /> Watch Simulation
                    </button>
                 </div>
                 
                 <div className="mt-12 flex items-center gap-8">
                    <div>
                        <div className="text-3xl font-bold text-slate-900 dark:text-white">650+</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Smiles Aligned</div>
                    </div>
                    <div className="w-px h-10 bg-slate-200 dark:bg-white/10"></div>
                    <div>
                        <div className="text-3xl font-bold text-slate-900 dark:text-white">18mo</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">Avg. Time</div>
                    </div>
                 </div>
              </RevealOnScroll>
           </div>

           {/* Animated Visual */}
           <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-[500px] aspect-square bg-white dark:bg-slate-800 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-white/5 p-8 flex items-center justify-center overflow-hidden group">
                  {/* CSS Animated Braces */}
                  <div className="relative w-64 h-40">
                      {/* Archwire */}
                      <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-xl">
                          <defs>
                              <linearGradient id="wireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#94a3b8" />
                                  <stop offset="50%" stopColor="#e2e8f0" />
                                  <stop offset="100%" stopColor="#94a3b8" />
                              </linearGradient>
                          </defs>
                          {/* The Wire - Animated */}
                          <path 
                            d="M10,60 Q100,10 190,60" 
                            fill="none" 
                            stroke="url(#wireGrad)" 
                            strokeWidth="4" 
                            strokeLinecap="round"
                            className="animate-[pulse_3s_ease-in-out_infinite]"
                          />
                          
                          {/* Brackets */}
                          {[30, 65, 100, 135, 170].map((x, i) => (
                              <g key={i} className="animate-[bounce_3s_infinite]" style={{ animationDelay: `${i * 0.2}s` }}>
                                  <rect x={x - 8} y={48} width="16" height="16" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
                                  <line x1={x - 8} y1={56} x2={x + 8} y2={56} stroke="#64748b" strokeWidth="1" />
                              </g>
                          ))}
                      </svg>
                      
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm animate-pulse">
                              Active Force Application
                          </div>
                      </div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-6 right-6 bg-white dark:bg-slate-700 p-3 rounded-xl shadow-lg animate-bounce duration-[3000ms]">
                      <Zap size={20} className="text-yellow-500" />
                  </div>
                  <div className="absolute bottom-6 left-6 bg-white dark:bg-slate-700 p-3 rounded-xl shadow-lg animate-bounce duration-[4000ms]">
                      <Shield size={20} className="text-green-500" />
                  </div>
              </div>
           </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-32 py-20">

         {/* MECHANICS SECTION */}
         <section className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealOnScroll>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">How do braces actually move teeth?</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                    It's biology, not just force. Braces apply gentle pressure to the periodontal ligament. This triggers osteoclasts to dissolve bone on one side and osteoblasts to build bone on the other.
                </p>
                
                <div className="space-y-6">
                    {[
                        { title: "Smart Bonding", desc: "Laser-guided bracket placement for precise root control." },
                        { title: "NiTi Wires", desc: "Shape-memory alloy wires that apply constant, gentle force." },
                        { title: "Biological Response", desc: "We pace adjustments to match your bone's healing cycle." }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">
                                {i + 1}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </RevealOnScroll>
            
            <div className="bg-white dark:bg-[#151b2b] p-8 rounded-[2rem] shadow-xl border border-slate-100 dark:border-white/5 relative">
                {/* Simulated Bone Remodeling Visual */}
                <div className="h-64 relative flex items-center justify-center bg-slate-50 dark:bg-black/20 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent"></div>
                    <div className="flex gap-1">
                        <div className="w-12 h-32 bg-white dark:bg-slate-300 rounded-b-xl border-4 border-slate-200 dark:border-slate-600 relative z-10 translate-x-4 transition-transform duration-[2000ms] ease-in-out"></div>
                        <div className="w-12 h-32 bg-white dark:bg-slate-300 rounded-b-xl border-4 border-slate-200 dark:border-slate-600 relative z-10 -translate-x-4 transition-transform duration-[2000ms] ease-in-out"></div>
                    </div>
                    {/* Arrows */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <ArrowLeft size={32} className="text-blue-500 animate-pulse mr-16" />
                        <ChevronRight size={32} className="text-blue-500 animate-pulse ml-16" />
                    </div>
                    <div className="absolute bottom-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Bone Remodeling Simulation</div>
                </div>
            </div>
         </section>

         {/* TYPES OF BRACES */}
         <section>
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Choose Your Hardware</h2>
                <p className="text-slate-600 dark:text-slate-400">From classic metal to invisible ceramic, pick what fits your lifestyle.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { name: "Metal Braces", desc: "Durable & classic. Best for complex cases.", price: "₹", badge: "Most Popular", color: "bg-slate-200" },
                    { name: "Ceramic", desc: "Tooth-colored brackets. Discreet aesthetic.", price: "₹₹", badge: "Aesthetic", color: "bg-orange-100" },
                    { name: "Self-Ligating", desc: "Damon System. Faster, less friction.", price: "₹₹₹", badge: "Fast", color: "bg-blue-100" },
                    { name: "Lingual", desc: "Hidden behind teeth. Truly invisible.", price: "₹₹₹₹", badge: "Invisible", color: "bg-purple-100" }
                ].map((type, i) => (
                    <RevealOnScroll key={i} delay={i * 100}>
                        <div className="bg-white dark:bg-[#151b2b] p-6 rounded-3xl border border-slate-100 dark:border-white/5 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                            <div className={`h-32 rounded-2xl mb-6 ${type.color} dark:bg-opacity-10 relative overflow-hidden`}>
                                <div className="absolute inset-0 flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                                    <div className="w-16 h-1 bg-current rounded-full"></div>
                                </div>
                            </div>
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{type.name}</h3>
                                <span className="text-xs font-bold px-2 py-1 bg-slate-100 dark:bg-white/10 rounded text-slate-600 dark:text-slate-300">{type.badge}</span>
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 h-10">{type.desc}</p>
                            <div className="font-bold text-slate-900 dark:text-white">{type.price}</div>
                        </div>
                    </RevealOnScroll>
                ))}
            </div>
         </section>

         {/* JOURNEY TIMELINE */}
         <section className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>
             
             <div className="relative z-10">
                 <h2 className="text-3xl font-bold mb-12 text-center">Your Smile Journey</h2>
                 
                 <div className="flex flex-col md:flex-row gap-4">
                     {/* Steps List */}
                     <div className="flex-1 space-y-2">
                         {journeyStages.map((stage, idx) => (
                             <div 
                                key={idx}
                                onClick={() => setActiveStage(idx)}
                                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${activeStage === idx ? 'bg-white/10 border-white/30 translate-x-2' : 'bg-transparent border-transparent hover:bg-white/5'}`}
                             >
                                 <div className="flex justify-between items-center mb-1">
                                     <h4 className="font-bold text-lg">{stage.title}</h4>
                                     <span className="text-xs font-bold bg-blue-600 px-2 py-1 rounded">{stage.month}</span>
                                 </div>
                                 <p className={`text-sm text-slate-400 transition-all ${activeStage === idx ? 'block opacity-100' : 'hidden opacity-0'}`}>{stage.desc}</p>
                             </div>
                         ))}
                     </div>

                     {/* Dynamic Display */}
                     <div className="flex-1 bg-black/30 rounded-3xl p-8 flex items-center justify-center relative min-h-[300px]">
                         <div className="text-center">
                             <div className="text-6xl font-black text-white/10 mb-4">{activeStage + 1}</div>
                             <h3 className="text-2xl font-bold mb-2">{journeyStages[activeStage].title}</h3>
                             <p className="text-slate-300 max-w-xs mx-auto">{journeyStages[activeStage].desc}</p>
                             
                             {/* Animated Progress Bar */}
                             <div className="w-full h-2 bg-white/10 rounded-full mt-8 overflow-hidden">
                                 <div 
                                    className="h-full bg-blue-500 transition-all duration-500" 
                                    style={{ width: `${((activeStage + 1) / journeyStages.length) * 100}%` }}
                                 ></div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
         </section>

         {/* RETAINERS INFO */}
         <section className="grid lg:grid-cols-2 gap-12 items-center">
             <div className="order-2 lg:order-1 bg-blue-50 dark:bg-blue-900/10 p-8 rounded-3xl border border-blue-100 dark:border-blue-800">
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Retention Phase</h3>
                 <p className="text-slate-600 dark:text-slate-400 mb-6">Teeth have a memory. Without retainers, they will drift back. We include a comprehensive retention plan.</p>
                 <ul className="space-y-3">
                     {[
                         "Fixed Lingual Retainer (Invisible wire behind teeth)",
                         "Essix Clear Retainers (Night wear)",
                         "1 Year Retention Monitoring included"
                     ].map((item, i) => (
                         <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                             <CheckCircle2 size={18} className="text-green-500" /> {item}
                         </li>
                     ))}
                 </ul>
             </div>
             <div className="order-1 lg:order-2">
                 <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Keep it Straight, Forever.</h2>
                 <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                     Orthodontics doesn't end when the braces come off. We provide dual retention (Fixed + Removable) to ensure your investment lasts a lifetime.
                 </p>
             </div>
         </section>

      </div>
    </div>
  );
};

export default BracesPage;
