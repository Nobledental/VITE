
import React, { useState, useEffect, useRef } from 'react';
/* Added Sparkles to the lucide-react import to resolve line 125 error */
import { 
  ArrowLeft, Shield, Award, Activity, 
  Check, ScanLine, Cpu, Droplets, Ruler, User,
  Beaker, ShieldCheck, Microscope, Info, Zap,
  TrendingUp, Dna, Layers, Target, ChevronRight, ChevronLeft,
  Sparkles
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation, Keyboard } from 'swiper/modules';
import { RevealOnScroll } from './RevealOnScroll';

// Custom styles for the carousel integration
const carouselStyles = `
  .implant-swiper .swiper-pagination-bullet {
    background: #3b82f6;
    opacity: 0.5;
  }
  .implant-swiper .swiper-pagination-bullet-active {
    background: #2563eb;
    opacity: 1;
    width: 24px;
    border-radius: 4px;
  }
  .implant-card-glow {
    position: relative;
  }
  .implant-card-glow::after {
    content: '';
    position: absolute;
    inset: -1px;
    background: linear-gradient(45deg, transparent, rgba(59, 130, 246, 0.3), transparent);
    z-index: -1;
    border-radius: inherit;
    opacity: 0;
    transition: opacity 0.5s;
  }
  .implant-card-glow:hover::after {
    opacity: 1;
  }
`;

interface Props {
  onBack: () => void;
}

const DentalImplantsPage: React.FC<Props> = ({ onBack }) => {
  const [vitals, setVitals] = useState({
    age: '35',
    smoking: 'none',
    diabetes: 'none',
    boneLoss: 'none',
    gumHealth: 'good'
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const runAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
        setIsAnalyzing(false);
        setShowResult(true);
    }, 2000);
  };

  const calculateScore = () => {
    let score = 100;
    if (vitals.smoking === 'heavy') score -= 30;
    if (vitals.smoking === 'light') score -= 15;
    if (vitals.diabetes === 'uncontrolled') score -= 40;
    if (vitals.diabetes === 'controlled') score -= 10;
    if (vitals.boneLoss === 'severe') score -= 35;
    if (vitals.boneLoss === 'moderate') score -= 15;
    if (vitals.gumHealth === 'poor') score -= 20;
    const ageNum = parseInt(vitals.age);
    if (ageNum > 70) score -= 10;
    if (ageNum < 18) score = 0; 
    return Math.max(0, score);
  };

  const getStatus = (score: number) => {
    if (score === 0 && parseInt(vitals.age) < 18) return { label: 'Ineligible (Growth)', color: 'text-red-500', advice: 'Jaw growth incomplete. Wait until age 21.' };
    if (score >= 85) return { label: 'Optimal Candidate', color: 'text-green-500', advice: 'Excellent bone support and systemic health. Ideal for immediate loading.' };
    if (score >= 60) return { label: 'Good Candidate', color: 'text-blue-500', advice: 'May require minor site preparation or PRF protocol for faster healing.' };
    if (score >= 40) return { label: 'Complex Case', color: 'text-amber-500', advice: 'Requires medical clearance and potential bone grafting.' };
    return { label: 'High Risk', color: 'text-red-500', advice: 'Significant systemic or local factors. Consult for alternative solutions.' };
  };

  const finalScore = calculateScore();
  const status = getStatus(finalScore);

  const lifecycleSteps = [
    {
      title: "Bio-Mapping",
      sub: "Phase 01",
      desc: "3D CBCT imaging captures bone density and nerve proximity with 0.1mm accuracy. We use AI to simulate the final aesthetic result before surgery.",
      icon: Target,
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      stats: ["Scan Time: 20s", "Accuracy: 99.9%"]
    },
    {
      title: "Guided Placement",
      sub: "Phase 02",
      desc: "Using a 3D-printed surgical guide, the implant is placed in the precise vector mapped during planning. This minimizes trauma and reduces swelling.",
      icon: Zap,
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      stats: ["Procedure: 30min", "Trauma: Minimal"]
    },
    {
      title: "Osseointegration",
      sub: "Phase 03",
      desc: "The titanium surface bonds with your jawbone on a cellular level. We use L-PRF (Leukocyte-Platelet Rich Fibrin) to accelerate this biological fuse.",
      icon: Dna,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      stats: ["Healing: 8-12 Weeks", "Stability: High"]
    },
    {
      title: "Aesthetic Loading",
      sub: "Phase 04",
      desc: "A custom-milled zirconia crown is attached. It mimics the light-reflecting properties of natural enamel, completing your smile transformation.",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&q=80&w=800",
      stats: ["Material: Zirconia", "Warranty: Lifetime"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <style>{carouselStyles}</style>
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Treatments
        </button>

        <header className="mb-20">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-widest mb-6">
              <Award size={14} /> ITI Certified Implantology Practice
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              The Gold Standard <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400">Dental Implants.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
              Biological tooth replacement using Swiss-engineered titanium and 3D navigation. Achieving 99.2% success through evidence-based surgical protocols.
            </p>
          </RevealOnScroll>
        </header>

        {/* HIGH-END CAROUSEL: TREATMENT LIFECYCLE */}
        <section className="mb-32 relative">
          <RevealOnScroll>
             <div className="flex items-center justify-between mb-12">
                <div>
                   <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Treatment Lifecycle</h2>
                   <p className="text-slate-500 mt-2">The biological roadmap to a permanent new tooth.</p>
                </div>
                <div className="hidden md:flex gap-2">
                   <button className="swiper-prev w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all">
                      <ChevronLeft size={24} />
                   </button>
                   <button className="swiper-next w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all">
                      <ChevronRight size={24} />
                   </button>
                </div>
             </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <Swiper
              modules={[Autoplay, Pagination, Navigation, Keyboard, EffectCoverflow]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2.5 }
              }}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 2.5,
                slideShadows: false,
              }}
              autoplay={{ delay: 5000 }}
              pagination={{ clickable: true }}
              navigation={{
                nextEl: '.swiper-next',
                prevEl: '.swiper-prev',
              }}
              className="implant-swiper overflow-visible"
            >
              {lifecycleSteps.map((step, idx) => (
                <SwiperSlide key={idx}>
                   <div className="bg-white dark:bg-[#151b2b] rounded-[3rem] p-10 border border-slate-100 dark:border-white/5 shadow-xl h-full flex flex-col implant-card-glow transition-all duration-500 group">
                      <div className="flex items-center justify-between mb-8">
                         <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                            <step.icon size={32} />
                         </div>
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{step.sub}</span>
                      </div>
                      
                      <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">{step.title}</h3>
                      <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8 flex-grow">{step.desc}</p>
                      
                      <div className="rounded-2xl overflow-hidden h-48 mb-8">
                         <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                      </div>

                      <div className="flex gap-3">
                         {step.stats.map((s, i) => (
                           <span key={i} className="px-3 py-1.5 bg-slate-50 dark:bg-black/20 rounded-lg text-[9px] font-black uppercase text-slate-500 tracking-widest border border-slate-100 dark:border-white/5">
                             {s}
                           </span>
                         ))}
                      </div>
                   </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </RevealOnScroll>
        </section>

        {/* CLINICAL DATA HUD */}
        <section className="mb-32 grid lg:grid-cols-2 gap-16 items-center">
           <RevealOnScroll>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Biological Engineering.</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
                Osseointegration is not just mechanical; it's a living bond. Our protocols use SLActive® surface technology to attract blood proteins, initiating bone growth within minutes of placement.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                 {[
                   { label: "Titanium Purity", value: "Grade 5", icon: ShieldCheck },
                   { label: "Stability Index", value: "85+ ISQ", icon: TrendingUp },
                   { label: "Bacterial Seal", value: "Conical", icon: Shield },
                   { label: "Bone Support", value: "Platform Switch", icon: Layers }
                 ].map((item, i) => (
                   <div key={i} className="p-6 bg-white dark:bg-[#151b2b] rounded-2xl border border-slate-100 dark:border-white/5 flex flex-col gap-2">
                      <item.icon size={20} className="text-blue-500" />
                      <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{item.label}</div>
                      <div className="text-xl font-bold text-slate-900 dark:text-white">{item.value}</div>
                   </div>
                 ))}
              </div>
           </RevealOnScroll>

           <RevealOnScroll>
              <div className="relative p-12 bg-white dark:bg-[#151b2b] rounded-[3rem] shadow-2xl border border-slate-100 dark:border-white/5 overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-teal-400"></div>
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-10 flex items-center gap-3">
                    <ScanLine className="text-blue-500" /> Candidate Viability Diagnostic
                 </h3>
                 
                 <div className="space-y-8">
                    <div className="space-y-3">
                       <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                          <span>Patient Age</span>
                          <span>{vitals.age} Years</span>
                       </div>
                       <input 
                          type="range" min="15" max="90" value={vitals.age} 
                          onChange={(e) => { setVitals({...vitals, age: e.target.value}); setShowResult(false); }}
                          className="w-full h-1.5 bg-slate-100 dark:bg-white/10 rounded-full appearance-none accent-blue-600"
                       />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-slate-400">Diabetes Status</label>
                          <select 
                            value={vitals.diabetes} 
                            onChange={(e) => {setVitals({...vitals, diabetes: e.target.value}); setShowResult(false);}}
                            className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                          >
                             <option value="none">None</option>
                             <option value="controlled">Controlled</option>
                             <option value="uncontrolled">Uncontrolled</option>
                          </select>
                       </div>
                       <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-slate-400">Smoking</label>
                          <select 
                            value={vitals.smoking} 
                            onChange={(e) => {setVitals({...vitals, smoking: e.target.value}); setShowResult(false);}}
                            className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                          >
                             <option value="none">Non-smoker</option>
                             <option value="light">Occasional</option>
                             <option value="heavy">Frequent</option>
                          </select>
                       </div>
                    </div>

                    <button 
                       onClick={runAnalysis}
                       disabled={isAnalyzing}
                       className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                       {isAnalyzing ? <Activity size={18} className="animate-spin" /> : <Cpu size={18} />}
                       {isAnalyzing ? 'Analyzing Bio-Compatibility...' : 'Calculate Viability Score'}
                    </button>
                 </div>

                 {showResult && !isAnalyzing && (
                    <div className="mt-10 p-8 rounded-3xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 animate-in fade-in zoom-in duration-500 text-center">
                       <div className="text-5xl font-black text-blue-600 dark:text-blue-400 mb-2">{finalScore}%</div>
                       <div className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">Viability Score</div>
                       <h4 className={`text-xl font-bold mb-2 ${status.color}`}>{status.label}</h4>
                       <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{status.advice}</p>
                    </div>
                 )}
              </div>
           </RevealOnScroll>
        </section>

        {/* GLOBAL PARTNERS */}
        <section className="mb-32">
           <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Our Surgical Infrastructure</h2>
           </div>
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Straumann Systems", desc: "Premium Swiss implants with SLA surface technology for 2x faster healing.", icon: ShieldCheck },
                { title: "L-PRF Protocol", desc: "Leukocyte-Platelet Rich Fibrin concentrates your growth factors for natural repair.", icon: Droplets },
                { title: "3D Custom Guides", desc: "Every surgery is planned digitally and executed via 3D-printed templates.", icon: ScanLine }
              ].map((item, i) => (
                <div key={i} className="bg-white dark:bg-[#151b2b] p-10 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-lg group hover:-translate-y-2 transition-all">
                   <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-cyan-400 mb-8 group-hover:scale-110 transition-transform">
                      <item.icon size={32} />
                   </div>
                   <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{item.title}</h4>
                   <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* CTA */}
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-7xl font-black mb-8 leading-[1] tracking-tighter">Restore Your <br/> Smile Forever.</h2>
              <p className="text-blue-100 text-xl mb-12 leading-relaxed font-medium">Book a 3D CBCT bone assessment at our Nallagandla facility for a definitive clinical plan.</p>
              <a href="https://wa.me/918610425342" className="inline-block bg-white text-blue-600 px-12 py-5 rounded-full font-black text-lg hover:shadow-2xl hover:scale-105 transition-all">
                Request Surgical Consult
              </a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DentalImplantsPage;
