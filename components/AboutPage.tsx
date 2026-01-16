
import React, { useEffect } from 'react';
import { ArrowLeft, Target, ShieldCheck, Heart, Users, Sparkles, Globe, Award, Microscope } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const AboutPage: React.FC<Props> = ({ onBack }) => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] pb-24 font-sans transition-colors duration-500 overflow-x-hidden pt-32">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors uppercase text-[10px] font-black tracking-[0.3em] mb-12"><ArrowLeft size={16}/> Back Home</button>
        
        <header className="mb-32">
          <RevealOnScroll>
            <h1 className="text-6xl md:text-[10rem] font-black text-slate-900 dark:text-white leading-[0.8] tracking-tighter mb-12">
              Beyond <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Dentistry.</span>
            </h1>
            <p className="text-3xl text-slate-500 dark:text-slate-400 max-w-4xl font-medium leading-tight">
              Noble Dental Care was founded on a simple biological principle: treat the mouth as the gateway to the body’s overall systemic wellness.
            </p>
          </RevealOnScroll>
        </header>

        <section className="grid lg:grid-cols-2 gap-24 items-center mb-40">
           <RevealOnScroll>
              <div className="relative rounded-[4rem] overflow-hidden aspect-square shadow-2xl border border-white/10 group">
                 <img src="https://images.unsplash.com/photo-1582752948309-dad47532276c?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
              </div>
           </RevealOnScroll>
           <RevealOnScroll>
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-8 block">Our DNA</span>
              <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-10 tracking-tight leading-none">Biological <br/> Integrity.</h2>
              <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-10">We reject aggressive commercial dentistry. Our team of surgeons specializes in minimally invasive protocols—saving as much natural tooth structure as possible through advanced micro-endodontics and biological implants.</p>
              <div className="grid grid-cols-2 gap-8">
                 {[
                   { icon: Microscope, label: "Evidence Based" },
                   { icon: Globe, label: "Global Standards" },
                   { icon: Award, label: "ISO Certified" },
                   { icon: ShieldCheck, label: "100% Sterile" }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600"><item.icon size={20}/></div>
                      <span className="text-xs font-black uppercase text-slate-900 dark:text-white tracking-widest">{item.label}</span>
                   </div>
                 ))}
              </div>
           </RevealOnScroll>
        </section>

        <section className="bg-slate-900 rounded-[5rem] p-12 md:p-32 text-white relative overflow-hidden mb-40 shadow-2xl">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px]"></div>
           <div className="relative z-10 text-center max-w-4xl mx-auto">
              <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter leading-none">A Legacy of <br/> Precision.</h2>
              <p className="text-2xl text-slate-400 font-medium leading-relaxed mb-20">Noble Dental Care serves the Nallagandla and Tellapur communities with a board of MDS specialists, each bringing over a decade of clinical mastery.</p>
              <div className="grid md:grid-cols-3 gap-16">
                 <div><div className="text-6xl font-black text-blue-500 mb-4">18+</div><div className="text-sm font-black uppercase tracking-widest text-slate-500">Years Experience</div></div>
                 <div><div className="text-6xl font-black text-blue-500 mb-4">25k+</div><div className="text-sm font-black uppercase tracking-widest text-slate-500">Successful Cases</div></div>
                 <div><div className="text-6xl font-black text-blue-500 mb-4">4.9/5</div><div className="text-sm font-black uppercase tracking-widest text-slate-500">Patient Rating</div></div>
              </div>
           </div>
        </section>

        <div className="text-center">
           <button onClick={onBack} className="px-12 py-5 bg-blue-600 text-white rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl">Back to Main Gateway</button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
