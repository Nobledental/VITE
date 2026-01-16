
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Heart, Baby, Smile, Zap, Ruler, Clock, 
  Shield, Award, Activity, Star, CheckCircle2, HeartPulse, Sparkle
} from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const KidsDentistryPage: React.FC<Props> = ({ onBack }) => {
  const [activeMilestone, setActiveMilestone] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const milestones = [
    { age: "0-6 Mo", title: "Gum Maintenance", desc: "Wipe gums with clean cloth after feeds. No bottles at bedtime to prevent nursing caries." },
    { age: "6-12 Mo", title: "First Visit", desc: "Well-baby checkup recommended by age 1 or when the first tooth erupts." },
    { age: "1-3 Yr", title: "Toddler Habits", desc: "Transition from bottle to cup. Monitoring thumb-sucking and pacifier habits." },
    { age: "6-12 Yr", title: "Sealant Phase", desc: "Protecting new permanent molars with painless resin coatings." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <header className="mb-20">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 font-bold text-xs uppercase tracking-widest mb-6">
              <Baby size={14} /> Hyderabad's Favorite Pediatric Practice
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              Healthy Smiles <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Grow with Love.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
              Newborn to teen roadmap for oral health. We focus on prevention, 
              fluoride safety, and building fearless dental memories.
            </p>
          </RevealOnScroll>
        </header>

        {/* MILESTONE TRACKER */}
        <section className="mb-32">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Eruption Milestone Tracker</h2>
           </div>

           <div className="flex flex-col md:flex-row gap-6 items-stretch">
              <div className="flex-1 space-y-3">
                 {milestones.map((m, i) => (
                    <button 
                       key={i}
                       onClick={() => setActiveMilestone(i)}
                       className={`w-full text-left p-6 rounded-[2rem] transition-all duration-500 border ${activeMilestone === i ? 'bg-purple-600 text-white border-purple-600 shadow-2xl scale-105' : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-100 dark:border-white/5 opacity-60'}`}
                    >
                       <span className="text-[10px] font-black uppercase tracking-widest opacity-70">{m.age}</span>
                       <h4 className="text-lg font-bold mt-1 tracking-tight">{m.title}</h4>
                    </button>
                 ))}
              </div>
              <div className="flex-[2] bg-white dark:bg-[#151b2b] rounded-[3rem] p-10 md:p-16 border border-slate-100 dark:border-white/5 shadow-2xl flex flex-col justify-center relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
                 <RevealOnScroll key={activeMilestone}>
                    <span className="text-6xl font-black text-purple-500/10 block mb-6">Stage {activeMilestone + 1}</span>
                    <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">{milestones[activeMilestone].title}</h3>
                    <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-10">{milestones[activeMilestone].desc}</p>
                    <div className="flex gap-4">
                       {[1,2,3].map(i => (
                          <div key={i} className={`h-1.5 flex-1 rounded-full ${activeMilestone >= i-1 ? 'bg-purple-500' : 'bg-slate-100 dark:bg-white/5'}`}></div>
                       ))}
                    </div>
                 </RevealOnScroll>
              </div>
           </div>
        </section>

        {/* NO TEARS PROTOCOL */}
        <section className="mb-32">
           <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]"></div>
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                 <div>
                    <h3 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Our "No-Tears" Protocol</h3>
                    <p className="text-slate-400 text-lg mb-10 leading-relaxed">We focus on positive reinforcement and "Tell-Show-Do" techniques to build confidence in every child.</p>
                    <div className="grid grid-cols-2 gap-6">
                       {[
                         { icon: Heart, label: "Calm Environment" },
                         { icon: Zap, label: "Painless Numbing" },
                         { icon: Shield, label: "Fluoride Safety" },
                         { icon: Smile, label: "Gift Rewards" }
                       ].map((item, i) => (
                         <div key={i} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-purple-400 border border-white/10">
                               <item.icon size={20} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-slate-200">{item.label}</span>
                         </div>
                       ))}
                    </div>
                 </div>
                 <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-[3rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
                    <img 
                       src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
                       alt="Pediatric Care" 
                       className="relative rounded-[2.5rem] shadow-2xl border-2 border-white/10"
                    />
                 </div>
              </div>
           </div>
        </section>

        {/* CTA */}
        <div className="text-center">
           <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-8 tracking-tighter">Start the Journey Right.</h2>
           <p className="text-lg text-slate-500 mb-12 max-w-xl mx-auto font-medium">Join our "Little Smiles" preventive program and get quarterly fluoride vanish vouchers.</p>
           <button className="px-12 py-5 bg-purple-600 text-white rounded-full font-black text-lg shadow-2xl shadow-purple-500/30 hover:scale-105 transition-transform">
              Book First Baby Visit
           </button>
        </div>
      </div>
    </div>
  );
};

export default KidsDentistryPage;
