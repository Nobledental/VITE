
import React, { useEffect, useRef } from 'react';
import { Phone, Star, CheckCircle2 } from 'lucide-react';

const heroStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;400;700;800&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;700;900&display=swap');

  #heroCanvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
    opacity: 0.55;
    transition: opacity 1s ease;
  }
  
  :global(.dark) #heroCanvas {
    opacity: 0.9; /* Reduced transparency (more visible) in cosmic/dark theme */
  }

  .adidas-card {
    position: relative;
    border-radius: 20px;
    box-shadow: -7px 7px 20px 0 rgba(0,0,0,0.40);
    width: 400px;
    background: #fff;
    font-family: 'Roboto', sans-serif;
    transition: transform 0.3s ease;
    z-index: 20;
  }
  
  :global(.dark) .adidas-card {
    background: #1e293b;
    box-shadow: -7px 7px 40px 0 rgba(0,0,0,0.7);
  }

  .card-head {
    border-radius: 20px 20px 0 0;
    display: block;
    width: 100%;
    height: 300px;
    background-image: linear-gradient(139deg, #04162E 10%, #95A2AD 100%);
    position: relative;
    overflow: hidden;
  }

  .surgical-video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.35;
    mix-blend-mode: overlay;
  }

  .card-head .logo {
    width: 60px;
    padding: 20px 0 0 20px; 
    position: relative;
    z-index: 30;
    filter: drop-shadow(0 4px 10px rgba(0,0,0,0.5));
  }

  .card-head h2 {
    font-size: 1.7rem;
    color: #fff;
    font-family: 'Roboto', sans-serif;
    padding: 20px 0 0 20px;
    letter-spacing: 3px;
    position: relative;
    z-index: 30;
    font-weight: 700;
  }
  
  .card-head .light {
    font-weight: 100;
  }

  .card-head .subtitle {
    color: #fff;
    font-family: 'Roboto', sans-serif;
    text-transform: uppercase;
    font-weight: 100;
    padding-left: 20px;
    margin: 0;
    letter-spacing: 3px;
    font-size: 0.8rem;
    position: relative;
    z-index: 30;
  }

  .card-head .product-pop {
    transform: rotate(-10deg);
    width: 440px;
    position: absolute;
    top: 3.5rem;
    right: -8rem;
    z-index: 40;
    filter: drop-shadow(0 20px 40px rgba(0,0,0,0.6));
    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .adidas-card:hover .product-pop {
    transform: rotate(-3deg) scale(1.05) translate(-10px, -10px);
  }

  .card-head .nmd {
    font-size: 9rem;
    color: #fff;
    font-family: 'Roboto', sans-serif;
    padding: 0;
    margin: 0;
    text-transform: uppercase;
    opacity: .15;
    letter-spacing: -10px;
    padding-left: 10px;
    position: absolute;
    bottom: -15px;
    left: 0;
    font-weight: 900;
    pointer-events: none;
  }

  .card-body {
    padding-bottom: 20px;
  }

  .card-body h3, .card-body p {
    font-family: 'Roboto', sans-serif;
    color: #132438;
    padding-left: 20px;
  }
  
  :global(.dark) .card-body h3, :global(.dark) .card-body p { color: #fff; }

  .card-body h3 {
    padding-top: 20px;
    text-transform: uppercase;
    font-size: 1.2rem;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .card-body .badge {
    background: #ef4444;
    color: #fff;
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: 900;
  }

  .card-body p {
    padding-top: 5px;
    font-size: 13px;
    color: #64748b;
    line-height: 1.4;
  }

  .rating {
    padding: 10px 0 0 20px;
    display: flex;
    gap: 2px;
    color: #132438;
  }
  
  :global(.dark) .rating { color: #fbbf24; }

  .size-label, .colours-label {
    display: block;
    font-family: 'Roboto', sans-serif;
    color: #132438;
    padding: 15px 0 8px 20px;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 11px;
    font-weight: 900;
    opacity: 0.6;
  }
  
  :global(.dark) .size-label, :global(.dark) .colours-label { color: #94a3b8; }

  .number-options {
    display: flex;
    gap: 15px;
    padding-left: 20px;
  }

  .number-options span {
    font-size: 12px;
    font-weight: 700;
    color: #132438;
    cursor: pointer;
  }
  
  :global(.dark) .number-options span { color: #fff; }

  .number-options .selected {
    background: #132438;
    color: #fff;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: -6px;
  }
  
  :global(.dark) .number-options .selected { background: #3b82f6; }

  .colorway {
    display: flex;
    gap: 10px;
    padding-left: 20px;
  }

  .dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 1px solid rgba(0,0,0,0.1);
  }

  .price-badge {
    display: block;
    position: absolute;
    background: #132438;
    color: #fff;
    width: 160px;
    height: 50px;
    border-radius: 10px;
    text-align: center;
    right: 20px;
    bottom: 20px;
    box-shadow: 0px 7px 20px 0 rgba(0,0,0,0.40);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    font-weight: 300;
    z-index: 50;
  }
  
  :global(.dark) .price-badge { background: #3b82f6; }

  .store-badges {
    display: flex;
    gap: 15px;
    margin-top: 30px;
  }

  .store-badge {
    height: 40px;
    width: auto;
    transition: transform 0.3s ease;
  }
  
  .store-badge:hover {
    transform: translateY(-3px);
  }
`;

interface HeroProps {
  onBookClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    let height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;

    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      orbit: Math.random() * 120 + 40,
      angle: Math.random() * Math.PI * 2
    }));

    let animationFrameId: number;

    function draw() {
      if (!context || !canvas) return;
      context.clearRect(0, 0, width, height);
      context.save();
      context.globalCompositeOperation = 'lighter';

      particles.forEach((p) => {
        p.angle += 0.002;
        p.x += p.speedX + Math.cos(p.angle) * 0.6;
        p.y += p.speedY + Math.sin(p.angle) * 0.6;

        if (p.x < -p.orbit) p.x = width + p.orbit;
        if (p.x > width + p.orbit) p.x = -p.orbit;
        if (p.y < -p.orbit) p.y = height + p.orbit;
        if (p.y > height + p.orbit) p.y = -p.orbit;

        const gradient = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.orbit);
        gradient.addColorStop(0, 'rgba(84, 179, 255, 0.65)');
        gradient.addColorStop(1, 'rgba(14, 21, 48, 0)');

        context.fillStyle = gradient;
        context.fillRect(p.x - p.orbit, p.y - p.orbit, p.orbit * 2, p.orbit * 2);

        context.fillStyle = 'rgba(255, 158, 94, 0.26)';
        context.beginPath();
        context.arc(p.x, p.y, p.size * 1.6, 0, Math.PI * 2);
        context.fill();
      });

      context.restore();
      animationFrameId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden bg-white dark:bg-[#020617] transition-colors duration-500">
      <style>{heroStyles}</style>
      
      {/* Dynamic Visual Particle Canvas */}
      <canvas ref={canvasRef} id="heroCanvas" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Block */}
          <div className="flex flex-col items-start space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full border border-blue-100 dark:border-blue-800">
               <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
               <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Nallagandla Surgical Wing</span>
            </div>
            
            <h1 className="text-5xl md:text-[5.5rem] font-black text-slate-900 dark:text-white leading-[0.85] tracking-tighter">
              Biological <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Precision.</span>
            </h1>
            
            <p className="text-xl text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
              At Noble Dental Care, we specialize in high-precision surgery and advanced endodontics. Experience a clinic that defines the future of painless oral science.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button onClick={onBookClick} className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase text-xs shadow-2xl transition-all hover:-translate-y-1">
                Book Surgery Session
              </button>
              <a href="tel:+918610425342" className="px-10 py-5 bg-white dark:bg-white/5 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2">
                <Phone size={16} /> Contact Specialist
              </a>
            </div>

            {/* App Store Logos */}
            <div className="store-badges">
               <a href="#" className="store-link">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="store-badge" />
               </a>
               <a href="#" className="store-link">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="store-badge" />
               </a>
            </div>
          </div>

          {/* Right: The requested "Adidas-Style" Clinical Card */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in-up" style={{ animationDelay: '200ms' }}>
             <div className="adidas-card">
                 <div className="card-head">
                     {/* Looping Oral Surgery Video */}
                     <video 
                       className="surgical-video" 
                       autoPlay loop muted playsInline
                       src="https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4"
                     />
                     <img className="logo" src="/images/dentalcare.nallagandla.png" alt="Logo" />
                     <h2>ITI_SLActive <span className="light">TITANIUM</span></h2>
                     <p className="subtitle">Swiss Grade Implant</p>
                     
                     {/* Popping Visual: Premium Implant */}
                     <img 
                       className="product-pop" 
                       src="https://dentcare-website-s3-bucket-01.s3.eu-north-1.amazonaws.com/storage/assets/uploads/JCK1DentcareZirconiaClassic-1.png" 
                       alt="Swiss Implant System" 
                     />
                     
                     <span className="nmd">ITI</span>
                 </div>
                 
                 <div className="card-body">
                   <section>
                     <h3>Straumann ITI <span className="badge">New</span></h3>
                     <p>Swiss-engineered SLActive® surface technology ensures 50% faster biological bone healing.</p>
                   </section>
                   
                   <section>
                     <div className="rating">
                       {[...Array(4)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                       <Star size={14} className="opacity-30" />
                     </div>
                   </section>
                   
                   <section>
                     <span className="size-label">Implant System</span>
                       <div className="number-options">
                         <span>Noble</span>
                         <span>Zimmer</span>
                         <span className="selected">ITI</span>
                         <span>GC</span>
                         <span>Bio</span>
                     </div>
                   </section>
                   
                   <section className="relative">
                     <span className="colours-label">Material Grade</span>
                       <div className="colorway">
                         <div className="dot bg-slate-300" title="Titanium G5"></div>
                         <div className="dot bg-white border border-slate-200" title="Zirconia"></div>
                         <div className="dot bg-slate-800 border border-slate-600 shadow-inner" title="Roxolid"></div>
                       </div>
                       
                       <div className="price-badge">
                         <span id="amount">₹ 25,000</span> 
                     </div>
                   </section>
                 </div>
              </div>

              {/* Verified Success Decor */}
              <div className="absolute -bottom-8 -left-8 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-white/5 flex items-center gap-4 animate-float">
                 <div className="w-12 h-12 rounded-2xl bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600">
                    <CheckCircle2 size={24} />
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Surgery Success</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">99.8% Verified</p>
                 </div>
              </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
