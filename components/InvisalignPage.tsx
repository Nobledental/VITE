
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Shield, Award, Activity, Sparkles, Smile, 
  Zap, Ruler, Clock, Smartphone, MessageCircle, ScanLine, SmartphoneIcon
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const InvisalignPage: React.FC<Props> = ({ onBack }) => {
  const [simulation, setSimulation] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#021830] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <header className="mb-20">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-widest mb-6">
              <Sparkles size={14} /> #1 Invisaligner Program Hyderabad
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              Invisible <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Orthodontics.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
              Straighten your teeth without wires. We use Noble In-House PETG trays 
              and Dr. Deepak's 3D planning for precision comfort and 30% faster results.
            </p>
          </RevealOnScroll>
        </header>

        {/* SMILE SIMULATOR */}
        <section className="mb-32">
          <div className="bg-white dark:bg-[#0b1a2f] rounded-[3rem] p-8 md:p-16 shadow-2xl border border-slate-100 dark:border-white/5 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">The Smile Simulator</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium">
                Experience the transformation before you commit. Our iTero scanner captures 6,000 images per second to create a biological twin of your jaw.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  { icon: Ruler, title: "0.1mm Precision", desc: "Digital tooth movements mapped by our Orthodontists." },
                  { icon: Clock, title: "7-Day Tray Cycles", desc: "Change to fresh trays weekly for consistent force." }
                ].map((f, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-black/20 border border-transparent dark:border-white/5">
                    <div className="text-cyan-500"><f.icon size={24} /></div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{f.title}</h4>
                      <p className="text-xs text-slate-500">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-cyan-50 dark:bg-cyan-900/10 rounded-2xl border border-cyan-100 dark:border-cyan-800/30">
                 <label className="block text-[10px] font-black uppercase text-cyan-600 tracking-widest mb-6 text-center">Simulate 12 Month Transformation</label>
                 <input 
                    type="range" min="0" max="100" value={simulation} 
                    onChange={(e) => setSimulation(parseInt(e.target.value))}
                    className="w-full h-3 bg-cyan-200 dark:bg-slate-700 rounded-full appearance-none accent-cyan-600"
                 />
                 <div className="flex justify-between mt-4 text-[10px] font-black uppercase text-cyan-500 tracking-widest opacity-60">
                    <span>Baseline</span>
                    <span>Aligned Smile</span>
                 </div>
              </div>
            </div>

            <div className="relative h-[450px] bg-slate-50 dark:bg-black/30 rounded-[3rem] flex items-center justify-center p-12 overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent"></div>
               <svg viewBox="0 0 200 120" className="w-full h-auto drop-shadow-2xl">
                   <g transform={`translate(${10 - simulation/10}, 0)`} className="transition-transform duration-300">
                       {[0,1,2,3,4].map(i => (
                           <rect 
                                key={i} 
                                x={30 + i*28} 
                                y={30} 
                                width="22" 
                                height="30" 
                                rx="6" 
                                fill="#fff" 
                                className="transition-all duration-300"
                                transform={`rotate(${(2 - i) * (15 - simulation/6.6)}, ${41 + i*28}, 45)`}
                           />
                       ))}
                   </g>
               </svg>
               <div className="absolute top-8 right-8 animate-pulse text-cyan-500">
                  <Smartphone size={24} />
               </div>
            </div>
          </div>
        </section>

        {/* ROADMAP */}
        <section className="mb-32">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Orthodontic Workflow</h2>
           </div>
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", icon: ScanLine, title: "Discovery Scan", desc: "3D digital impressions with iTero. No more traditional molds." },
                { step: "02", icon: Zap, title: "AI Staging", desc: "Preview your finished smile video before approving your custom trays." },
                { step: "03", icon: Award, title: "Noble Fit Day", desc: "Receive your sequential kit and start your invisible journey." }
              ].map((item, i) => (
                <div key={i} className="bg-white dark:bg-[#151b2b] p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-lg group hover:-translate-y-2 transition-all">
                   <div className="text-4xl font-black text-cyan-500/10 mb-6">{item.step}</div>
                   <div className="w-14 h-14 rounded-2xl bg-cyan-50 dark:bg-cyan-900/20 flex items-center justify-center text-cyan-600 mb-8 group-hover:scale-110 transition-transform">
                      <item.icon size={32} />
                   </div>
                   <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">{item.title}</h4>
                   <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* CTA */}
        <div className="bg-cyan-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Smile Invisibly.</h2>
              <p className="text-cyan-100 text-xl mb-12 leading-relaxed">WhatsApp us your smile photos for a preliminary AI-mockup analysis within 12 hours.</p>
              <a href="https://wa.me/918610425342" className="inline-block bg-white text-cyan-600 px-12 py-5 rounded-full font-black text-lg hover:shadow-2xl hover:scale-105 transition-all">
                Get Free Mockup
              </a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default InvisalignPage;
