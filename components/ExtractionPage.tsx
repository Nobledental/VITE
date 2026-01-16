
import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, Shield, Zap, Activity, Clock, Scissors, Heart, 
  MessageCircle, Info, Check, AlertTriangle, Thermometer, 
  Droplets, Scan, Microscope, Calendar, CheckCircle2, ChevronRight,
  Sparkles, Coffee, Utensils, Ban, Stethoscope, FileText, X
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation, Keyboard } from 'swiper/modules';
import { RevealOnScroll } from './RevealOnScroll';

const cssStyles = `
  .extraction-swiper .swiper-pagination-bullet {
    background: #3b82f6;
    opacity: 0.5;
  }
  .extraction-swiper .swiper-pagination-bullet-active {
    background: #2563eb;
    opacity: 1;
    width: 24px;
    border-radius: 4px;
  }
  @keyframes ripple {
    0% { transform: scale(0.8); opacity: 1; }
    100% { transform: scale(2.4); opacity: 0; }
  }
  .ripple-effect {
    position: absolute;
    border-radius: 50%;
    background: rgba(59, 130, 246, 0.2);
    animation: ripple 2s infinite;
  }
  .piezo-glow {
    filter: drop-shadow(0 0 8px #60a5fa);
  }
`;

interface Props {
  onBack: () => void;
}

const ExtractionPage: React.FC<Props> = ({ onBack }) => {
  const [isAnesthesiaActive, setIsAnesthesiaActive] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const recoveryMilestones = [
    {
      day: "Hour 0-4",
      title: "Clot Formation",
      icon: Droplets,
      color: "text-red-500",
      desc: "The critical phase. The PRF dome stabilizes the extraction site. Focus on firm pressure on gauze.",
      dos: ["Bite firmly on gauze for 45 mins", "Keep head elevated at 30°"],
      donts: ["Do not spit", "No rinsing", "No straws"]
    },
    {
      day: "Day 1-2",
      title: "Inflammation Control",
      icon: Thermometer,
      color: "text-blue-500",
      desc: "Swelling is normal and usually peaks on Day 2. We use cold therapy to manage external edema.",
      dos: ["Ice packs (20 min on/off)", "Soft cool foods (Yogurt, Smoothies)", "Saltwater rinses (Gentle)"],
      donts: ["No hot drinks", "No physical exercise", "No smoking"]
    },
    {
      day: "Day 3-5",
      title: "Tissue Bridging",
      icon: Activity,
      color: "text-green-500",
      desc: "The socket begins to close. You might notice a yellowish/white covering—this is healthy granulation tissue.",
      dos: ["Transition to semi-solids", "Maintain careful hygiene", "Warm compresses"],
      donts: ["Don't poke the site", "Avoid crunchy snacks", "No alcohol"]
    },
    {
      day: "Day 7+",
      title: "Structural Healing",
      icon: Sparkles,
      color: "text-purple-500",
      desc: "Stitches (if any) are usually removed. Bone remodeling underneath is active for the next 3 months.",
      dos: ["Return to normal diet", "Follow-up for implant planning", "Routine brushing"],
      donts: ["Don't skip the checkup"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <style>{cssStyles}</style>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Nav */}
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Treatments
        </button>

        {/* Hero */}
        <header className="mb-32">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-widest mb-8">
              <Shield size={14} /> Minimal Trauma & Biological Recovery
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.85] mb-10 tracking-tighter">
              Atraumatic <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Extraction.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed mb-12">
              Revolutionizing tooth removal using <strong>Piezo-Ultrasonics</strong> and <strong>PRF Biological Scaffolding</strong>. Achieving 94% less post-op swelling through micro-surgical precision.
            </p>
            
            <div className="flex flex-wrap gap-8">
              {[
                { label: "Recovery Speed", value: "2x Faster", icon: Zap },
                { label: "Success Triage", value: "99.8%", icon: Activity },
                { label: "Planning", value: "3D CBCT", icon: Scan }
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#151b2b] shadow-lg flex items-center justify-center text-blue-600">
                    <stat.icon size={22} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </header>

        {/* PIEZO SURGERY VISUAL HUD */}
        <section className="mb-40 grid lg:grid-cols-2 gap-20 items-center">
           <RevealOnScroll>
              <div className="relative p-12 bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                 <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]"></div>
                 
                 <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-12 flex items-center gap-3">
                       <Scissors className="text-blue-400" /> Ultrasonic Bone Sculpting
                    </h3>
                    
                    <div className="relative aspect-square flex items-center justify-center">
                       {/* Animated Tooth Extraction Simulation */}
                       <svg viewBox="0 0 200 200" className="w-64 h-64 drop-shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                          <path d="M40,160 Q100,190 160,160 L165,80 Q100,50 35,80 Z" fill="#fff" opacity="0.9" />
                          <path d="M40,160 Q100,190 160,160 L165,110 Q100,100 35,110 Z" fill="#1e293b" />
                          
                          {/* Piezo Tip */}
                          <g className="animate-[bounce_2s_infinite]">
                             <rect x="98" y="10" width="4" height="80" fill="#60a5fa" className="piezo-glow" />
                             <circle cx="100" cy="90" r="4" fill="#fff" className="animate-ping" />
                          </g>

                          {/* Vibration Waves */}
                          <circle cx="100" cy="110" r="10" stroke="#60a5fa" strokeWidth="1" fill="none" className="animate-[ping_1.5s_linear_infinite]" />
                          <circle cx="100" cy="110" r="20" stroke="#60a5fa" strokeWidth="0.5" fill="none" className="animate-[ping_2s_linear_infinite]" />
                       </svg>

                       <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                          <div className="ripple-effect top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48"></div>
                       </div>
                    </div>

                    <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10 text-center">
                       <p className="text-xs font-black uppercase text-blue-400 tracking-[0.3em] mb-2">Piezosurgery® Logic</p>
                       <p className="text-sm text-slate-400 leading-relaxed">Unlike drills, ultrasonic vibrations only cut hard mineralized tissue, leaving soft nerves and vessels completely untouched.</p>
                    </div>
                 </div>
              </div>
           </RevealOnScroll>

           <RevealOnScroll>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">The "No-Drill" Philosophy.</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10 font-medium">
                Traditional extractions rely on rotational force which generates heat and causes bone trauma. Our Piezosurgical approach uses modulated ultrasonic waves to lift the tooth with zero mechanical pressure.
              </p>
              
              <div className="space-y-6">
                 {[
                   { icon: Zap, title: "Electronic Anesthesia", desc: "Computerized numbing that target specific nerves with zero sting." },
                   { icon: Microscope, title: "Fiber-Optic Lighting", desc: "High-intensity LED illumination reveals complex root anatomy." },
                   { icon: Droplets, title: "L-PRF Protocol", desc: "We use your own blood growth factors to seal the socket naturally." }
                 ].map((feat, i) => (
                   <div key={i} className="flex gap-6 p-6 bg-white dark:bg-[#151b2b] rounded-3xl border border-slate-100 dark:border-white/5 hover:shadow-xl transition-all">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shrink-0">
                         <feat.icon size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-900 dark:text-white mb-1">{feat.title}</h4>
                         <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{feat.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </RevealOnScroll>
        </section>

        {/* RECOVERY HUB CAROUSEL */}
        <section className="mb-40 relative">
           <RevealOnScroll>
              <div className="text-center mb-16">
                 <h2 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">The Recovery Roadmap</h2>
                 <p className="text-slate-500 mt-2 font-medium">Follow our clinically validated schedule for a pain-free healing cycle.</p>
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
                  1200: { slidesPerView: 3 }
                }}
                coverflowEffect={{
                  rotate: 10,
                  stretch: 0,
                  depth: 100,
                  modifier: 1,
                  slideShadows: false,
                }}
                autoplay={{ delay: 6000 }}
                pagination={{ clickable: true }}
                className="extraction-swiper overflow-visible pb-20"
              >
                {recoveryMilestones.map((milestone, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="bg-white dark:bg-[#151b2b] p-10 rounded-[3rem] border border-slate-100 dark:border-white/5 shadow-2xl h-full flex flex-col group transition-all duration-500">
                       <div className="flex justify-between items-center mb-10">
                          <div className={`w-14 h-14 rounded-2xl bg-slate-50 dark:bg-black/20 flex items-center justify-center ${milestone.color}`}>
                             <milestone.icon size={32} />
                          </div>
                          <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">{milestone.day}</span>
                       </div>
                       
                       <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">{milestone.title}</h3>
                       <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 flex-grow">{milestone.desc}</p>
                       
                       <div className="space-y-6 pt-6 border-t border-slate-50 dark:border-white/5">
                          <div>
                             <div className="text-[10px] font-black uppercase text-green-500 tracking-widest mb-3 flex items-center gap-2">
                                <Check size={12} /> Positive Actions
                             </div>
                             <ul className="space-y-2">
                                {milestone.dos.map((doItem, i) => (
                                   <li key={i} className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                      <div className="w-1 h-1 rounded-full bg-slate-300"></div> {doItem}
                                   </li>
                                ))}
                             </ul>
                          </div>
                          <div>
                             {/* Added missing X icon component to fix 'Cannot find name X' error */}
                             <div className="text-[10px] font-black uppercase text-red-500 tracking-widest mb-3 flex items-center gap-2">
                                <X size={12} /> Avoid Strictly
                             </div>
                             <ul className="space-y-2">
                                {milestone.donts.map((dontItem, i) => (
                                   <li key={i} className="text-xs font-bold text-slate-400 flex items-center gap-2 line-through">
                                      <div className="w-1 h-1 rounded-full bg-red-400/30"></div> {dontItem}
                                   </li>
                                ))}
                             </ul>
                          </div>
                       </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
           </RevealOnScroll>
        </section>

        {/* NUTRITION & MEDICATION HUD */}
        <section className="mb-40 grid lg:grid-cols-2 gap-12">
           <RevealOnScroll>
              <div className="bg-white dark:bg-[#151b2b] p-12 rounded-[3rem] border border-slate-100 dark:border-white/5 shadow-sm h-full">
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-10 flex items-center gap-3">
                    <Utensils className="text-amber-500" /> Surgical Nutrition Guide
                 </h3>
                 <div className="grid grid-cols-2 gap-6">
                    {[
                      { title: "Allowed", list: ["Cold Soup", "Greek Yogurt", "Mashed Avocado", "Protein Shakes"], icon: Check, color: "text-green-500" },
                      { title: "Restricted", list: ["Spicy Foods", "Crunchy Chips", "Hot Coffee", "Rice Grains"], icon: Ban, color: "text-red-500" }
                    ].map((sec, i) => (
                      <div key={i}>
                         <h4 className={`text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2 ${sec.color}`}>
                            <sec.icon size={14} /> {sec.title}
                         </h4>
                         <ul className="space-y-3">
                            {sec.list.map((food, j) => (
                              <li key={j} className="text-xs font-bold text-slate-600 dark:text-slate-400">{food}</li>
                            ))}
                         </ul>
                      </div>
                    ))}
                 </div>
                 <div className="mt-10 p-5 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-800/30 flex items-start gap-4">
                    <Info className="text-amber-500 shrink-0" size={20} />
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-medium leading-relaxed">Avoid grains like rice for 72 hours as they can easily get trapped in the socket and cause infection.</p>
                 </div>
              </div>
           </RevealOnScroll>

           <RevealOnScroll>
              <div className="bg-white dark:bg-[#151b2b] p-12 rounded-[3rem] border border-slate-100 dark:border-white/5 shadow-sm h-full">
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-10 flex items-center gap-3">
                    <Stethoscope className="text-blue-500" /> Medication Staggering
                 </h3>
                 <div className="space-y-8">
                    <div className="p-6 bg-slate-50 dark:bg-black/20 rounded-2xl border border-slate-100 dark:border-white/5">
                       <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest">Analgesic Protocol</span>
                          <span className="text-[10px] font-bold text-slate-400">Step 1</span>
                       </div>
                       <h4 className="font-bold text-slate-900 dark:text-white mb-2">Paracetamol (Dolo 650)</h4>
                       <p className="text-xs text-slate-500 leading-relaxed font-medium">Standard baseline comfort. Take every 6-8 hours as directed by our team.</p>
                    </div>
                    
                    <div className="p-6 bg-slate-50 dark:bg-black/20 rounded-2xl border border-slate-100 dark:border-white/5 border-l-4 border-l-indigo-500">
                       <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">Anti-Inflammatory</span>
                          <span className="text-[10px] font-bold text-slate-400">Step 2</span>
                       </div>
                       <h4 className="font-bold text-slate-900 dark:text-white mb-2">Ibuprofen (Ibugesic Plus)</h4>
                       <p className="text-xs text-slate-500 leading-relaxed font-medium">Reduces peak swelling. Stagger this 2 hours apart from Paracetamol for the best results.</p>
                    </div>
                 </div>
                 <p className="mt-8 text-[10px] font-bold text-slate-400 uppercase text-center tracking-widest italic">Always follow the written clinical script provided after your session.</p>
              </div>
           </RevealOnScroll>
        </section>

        {/* CLINICAL RED FLAGS */}
        <section className="mb-40">
           <RevealOnScroll>
              <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <AlertTriangle size={120} className="text-red-500" />
                 </div>
                 <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-red-600 dark:text-red-400 mb-8 tracking-tight">Clinical Red Flags</h3>
                    <p className="text-lg text-red-700/70 dark:text-red-400/70 mb-12 max-w-2xl font-medium">Contact our emergency line immediately on <strong>+91 86104 25342</strong> if you notice any of these symptoms:</p>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                       {[
                         { title: "Excessive Bleeding", desc: "Bright red blood that fills the mouth in under 5 minutes." },
                         { title: "Severe Pain", desc: "Discomfort that is not controlled by prescribed analgesics." },
                         { title: "Fever Spikes", desc: "Temperature exceeding 101°F after the first 24 hours." },
                         { title: "Difficulty Swallowing", desc: "Swelling that begins to obstruct airway or tongue movement." }
                       ].map((flag, i) => (
                         <div key={i} className="bg-white/50 dark:bg-black/20 p-6 rounded-3xl border border-red-200 dark:border-red-900/20">
                            <h4 className="font-black text-red-600 dark:text-red-400 mb-2 uppercase text-[10px] tracking-widest">{flag.title}</h4>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{flag.desc}</p>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </RevealOnScroll>
        </section>

        {/* CTA */}
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-7xl font-black mb-8 leading-[1] tracking-tighter">Fast. Biological. Painless.</h2>
              <p className="text-blue-100 text-xl mb-12 leading-relaxed font-medium">Have an emergency or a complex wisdom tooth? Start with a digital triage on WhatsApp.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <a href="https://wa.me/918610425342" className="inline-block bg-white text-blue-600 px-12 py-5 rounded-full font-black text-lg hover:shadow-2xl hover:scale-105 transition-all">
                    WhatsApp Triage
                 </a>
                 <a href="#contact" className="inline-block bg-blue-700 text-white border border-blue-400 px-12 py-5 rounded-full font-black text-lg hover:bg-blue-800 transition-all">
                    Book Surgery
                 </a>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ExtractionPage;
