
import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, Check, X, Info, Layers, Zap, Shield, ChevronRight, Play, Sun, Palette, 
  Sparkles, Award, Ruler, Microscope, Target, ChevronLeft
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation, Keyboard } from 'swiper/modules';
import { RevealOnScroll } from './RevealOnScroll';

// Custom styles for high-end feel
const customStyles = `
  .material-swiper .swiper-pagination-bullet {
    background: #4f46e5;
    opacity: 0.5;
  }
  .material-swiper .swiper-pagination-bullet-active {
    background: #6366f1;
    opacity: 1;
    width: 30px;
    border-radius: 4px;
  }
  .glass-card {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.05);
  }
  @keyframes scan-glow {
    0% { top: -10%; }
    100% { top: 110%; }
  }
  .scan-effect::after {
    content: '';
    position: absolute;
    left: 0;
    width: 100%;
    height: 2px;
    background: #6366f1;
    box-shadow: 0 0 15px #6366f1;
    animation: scan-glow 3s linear infinite;
    z-index: 20;
  }
`;

interface Props {
  onBack: () => void;
}

const CrownsBridgesPage: React.FC<Props> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeMaterial, setActiveMaterial] = useState('zirconia');
  const [shade, setShade] = useState(1); 
  const shades = ['A1 (Hollywood)', 'A2 (Natural)', 'A3 (Warm)', 'A3.5 (Dark)', 'B1 (Pearl)'];
  const shadeColors = ['#FFFFFF', '#F4F1E1', '#EDE4C5', '#E5D6A0', '#F9F9F9'];

  const materials = [
    {
      id: 'zirconia',
      name: "Monolithic Zirconia",
      sub: "Ivoclar IPS e.max ZirCAD",
      desc: "Full-strength zirconia with gradient translucency. Optimized for durability in the molar regions with virtually zero fracture risk.",
      img: "https://dentcare-website-s3-bucket-01.s3.eu-north-1.amazonaws.com/storage/assets/uploads/JCK1DentcareZirconiaClassic-1.png",
      strength: "1200 MPa",
      indications: "Posteriors, Bridges",
      aestheticRank: "★★★★☆"
    },
    {
      id: 'emax',
      name: "IPS e.max Press",
      sub: "Lithium Disilicate",
      desc: "The ultimate in translucency and light diffusion. Hand-pressed for unmatched margin accuracy and lifelike tooth blending.",
      img: "https://dentcare-website-s3-bucket-01.s3.eu-north-1.amazonaws.com/storage/assets/uploads/ngE2IPSEMAX1x.jpg",
      strength: "450-500 MPa",
      indications: "Veneers, Front Crowns",
      aestheticRank: "★★★★★"
    },
    {
      id: 'dmls',
      name: "DMLS PFM",
      sub: "Laser Sintered Metal",
      desc: "Cobalt-chrome framework sintered with fiber lasers for 100% porosity-free strength, layered with premium Vita VM9 porcelain.",
      img: "https://dentcare-website-s3-bucket-01.s3.eu-north-1.amazonaws.com/storage/assets/uploads/5GOcDentCareDMLSpfm(2).jpg",
      strength: "900+ MPa",
      indications: "Long-Span Bridges",
      aestheticRank: "★★★☆☆"
    },
    {
      id: 'peek',
      name: "BioHPP PEEK",
      sub: "High-Perf Polymer",
      desc: "Shock-absorbing ceramic-filled PEEK framework. Ideal for patients with bruxism or full-arch implant hybrids.",
      img: "https://dentcare-website-s3-bucket-01.s3.eu-north-1.amazonaws.com/storage/assets/uploads/k6VjDentCarePEEK2.jpg",
      strength: "Elastic Modulus",
      indications: "Hybrids, Seniors",
      aestheticRank: "★★★☆☆"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 font-sans transition-colors duration-500 overflow-x-hidden pt-24">
      <style>{customStyles}</style>
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors uppercase text-xs font-bold tracking-widest group mb-12">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Treatments
        </button>

        <header className="mb-20">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-6">
              <Sparkles size={14} /> CAD/CAM Digital Esthetics
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.9] mb-8 tracking-tighter">
              Precision <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Restorations.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
              Engineered strength meets natural beauty. Using 5-axis milling and 3D intraoral mapping to deliver crowns that fit within 5 microns of accuracy.
            </p>
          </RevealOnScroll>
        </header>

        {/* MATERIAL CAROUSEL: THE CROWN GALLERY */}
        <section className="mb-32 relative">
          <RevealOnScroll>
             <div className="flex items-center justify-between mb-12">
                <div>
                   <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Material Library</h2>
                   <p className="text-slate-500 mt-2">Compare strength and aesthetics across our premium options.</p>
                </div>
                <div className="hidden md:flex gap-2">
                   <button className="mat-prev w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
                      <ChevronLeft size={24} />
                   </button>
                   <button className="mat-next w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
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
                1200: { slidesPerView: 3 }
              }}
              coverflowEffect={{
                rotate: 20,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false,
              }}
              autoplay={{ delay: 6000 }}
              pagination={{ clickable: true }}
              navigation={{
                nextEl: '.mat-next',
                prevEl: '.mat-prev',
              }}
              className="material-swiper overflow-visible"
            >
              {materials.map((mat, idx) => (
                <SwiperSlide key={idx}>
                   <div className="bg-white dark:bg-[#151b2b] rounded-[3rem] p-10 border border-slate-100 dark:border-white/5 shadow-2xl h-full flex flex-col transition-all duration-500 group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-bl-full"></div>
                      
                      <div className="aspect-square rounded-3xl overflow-hidden mb-8 bg-slate-50 dark:bg-black/20">
                         <img src={mat.img} alt={mat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                      </div>

                      <div className="mb-6">
                         <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 block mb-2">{mat.sub}</span>
                         <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{mat.name}</h3>
                      </div>
                      
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 flex-grow font-medium">{mat.desc}</p>
                      
                      <div className="pt-6 border-t border-slate-50 dark:border-white/5 space-y-4">
                         <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                            <span className="text-slate-400">Flex Strength</span>
                            <span className="text-indigo-600 dark:text-indigo-400">{mat.strength}</span>
                         </div>
                         <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                            <span className="text-slate-400">Esthetic Rank</span>
                            <span className="text-amber-500">{mat.aestheticRank}</span>
                         </div>
                      </div>
                   </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </RevealOnScroll>
        </section>

        {/* PRECISION WORKFLOW & SHADE HUD */}
        <section className="mb-32 grid lg:grid-cols-2 gap-16 items-center">
           <RevealOnScroll>
              <div className="relative p-12 bg-slate-900 rounded-[3rem] shadow-2xl border border-white/5 overflow-hidden text-white">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                 <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                       <Palette className="text-indigo-400" /> Smart Shade Mapping
                    </h3>
                    
                    <div className="flex flex-col items-center gap-12">
                       {/* High-End Realistic Tooth Preview */}
                       <div 
                          className="w-48 h-64 rounded-[3rem] border-4 border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-colors duration-700 relative overflow-hidden"
                          style={{ backgroundColor: shadeColors[shade] }}
                       >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/10"></div>
                          <div className="absolute top-1/4 left-1/4 w-32 h-1 bg-white/20 blur-md rotate-45"></div>
                          <div className="absolute bottom-1/4 right-1/4 w-32 h-1 bg-black/5 blur-md rotate-45"></div>
                          
                          {/* HUD Overlay */}
                          <div className="absolute inset-0 p-6 flex flex-col justify-between items-center pointer-events-none">
                             <div className="w-full flex justify-between">
                                <div className="w-4 h-4 border-t-2 border-l-2 border-indigo-400"></div>
                                <div className="w-4 h-4 border-t-2 border-r-2 border-indigo-400"></div>
                             </div>
                             <span className="text-sm font-black text-black/20 mix-blend-overlay uppercase tracking-[0.5em]">{shades[shade].split(' ')[0]}</span>
                             <div className="w-full flex justify-between">
                                <div className="w-4 h-4 border-b-2 border-l-2 border-indigo-400"></div>
                                <div className="w-4 h-4 border-b-2 border-r-2 border-indigo-400"></div>
                             </div>
                          </div>
                       </div>

                       <div className="w-full space-y-8">
                          <input 
                            type="range" min="0" max="4" value={shade} 
                            onChange={(e) => setShade(parseInt(e.target.value))}
                            className="w-full h-2 bg-white/10 rounded-full appearance-none accent-white cursor-pointer"
                          />
                          <div className="flex justify-between items-center">
                             {shades.map((s, i) => (
                               <div key={i} onClick={() => setShade(i)} className={`cursor-pointer transition-all duration-300 ${shade === i ? 'scale-125 opacity-100' : 'opacity-40 hover:opacity-60'}`}>
                                  <div className="w-8 h-8 rounded-lg border border-white/20 shadow-lg" style={{backgroundColor: shadeColors[i]}}></div>
                                  <div className="text-[8px] font-black text-center mt-2 uppercase">{s.split(' ')[0]}</div>
                               </div>
                             ))}
                          </div>
                          <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                             <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Spectral Analysis Match</p>
                             <h4 className="text-lg font-bold mt-1">{shades[shade]}</h4>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </RevealOnScroll>

           <RevealOnScroll>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Laboratory 4.0.</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10 font-medium">
                Our in-house 5-axis milling machines transform medical-grade blocks into anatomical masterpieces. Every crown is glazed by master ceramists to mimic the complex opalescence of natural dentin.
              </p>
              
              <div className="space-y-6">
                 {[
                   { icon: Microscope, title: "Micro-Precision Fit", desc: "Digital margin mapping ensures a seal that lasts decades." },
                   { icon: Target, title: "Occlusal Balance", desc: "AI calculates your bite pressure to prevent jaw strain." },
                   { icon: Award, title: "10-Year Warranty", desc: "Confidence in our zirconia and monolithic ceramic lines." }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-4 p-6 bg-white dark:bg-[#151b2b] rounded-3xl border border-slate-100 dark:border-white/5 shadow-sm group hover:shadow-xl transition-all">
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:rotate-12 transition-transform">
                        <item.icon size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </RevealOnScroll>
        </section>

        {/* VIDEO INFRASTRUCTURE */}
        <section className="mb-32">
           <div className="bg-white dark:bg-[#151b2b] rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-white/5 grid lg:grid-cols-2 group">
              <div className="p-12 md:p-20 flex flex-col justify-center">
                 <div className="text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Clinical Case Study</div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-none">Crafting the Perfect Bridge.</h2>
                 <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 leading-relaxed font-medium">Watch our master technician hand-layer porcelain onto a laser-sintered Cobalt-Chrome framework.</p>
                 <button className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-indigo-600 group-hover:gap-5 transition-all">
                    Explore Case Archives <ArrowLeft className="rotate-180" size={18} />
                 </button>
              </div>
              <div className="h-[450px] lg:h-auto bg-slate-900 relative overflow-hidden scan-effect">
                 <iframe 
                    src="https://www.youtube.com/embed/RFKKqYG4rG4?autoplay=1&mute=1&controls=0&loop=1&playlist=RFKKqYG4rG4" 
                    className="w-full h-full object-cover opacity-60" 
                    title="Ceramic Layering"
                 ></iframe>
                 <div className="absolute inset-0 bg-indigo-900/20 mix-blend-overlay"></div>
              </div>
           </div>
        </section>

        {/* CTA */}
        <div className="bg-indigo-600 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-7xl font-black mb-8 leading-[0.9] tracking-tighter">Engineered <br/> Excellence.</h2>
              <p className="text-indigo-100 text-xl mb-12 leading-relaxed font-medium">Replace old metal fillings or restore broken teeth with biological zirconia. 2-day priority lab turnaround available.</p>
              <a href="https://wa.me/918610425342" className="inline-block bg-white text-indigo-600 px-12 py-5 rounded-full font-black text-lg hover:shadow-2xl hover:scale-105 transition-all">
                Book Digital Scan
              </a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CrownsBridgesPage;
