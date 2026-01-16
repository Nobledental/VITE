
import React, { useState, useEffect } from 'react';
import { Activity, Sparkles, Bot, Shield, Megaphone, Zap, Calendar, Heart } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import MissionValues from './components/MissionValues';
import Credentials from './components/Credentials';
import Gallery from './components/Gallery';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import BookingModal from './components/BookingModal';
import Products from './components/Products';
import AllTreatments from './components/AllTreatments';
import TreatmentDetail from './components/TreatmentDetail';
import DentalImplantsPage from './components/DentalImplantsPage';
import CrownsBridgesPage from './components/CrownsBridgesPage';
import ExtractionPage from './components/ExtractionPage';
import FillingsPage from './components/FillingsPage';
import BracesPage from './components/BracesPage';
import InvisalignPage from './components/InvisalignPage';
import KidsDentistryPage from './components/KidsDentistryPage';
import PregnancyCarePage from './components/PregnancyCarePage';
import RootCanalPage from './components/RootCanalPage';
import ScalingPage from './components/ScalingPage';
import BlogPage from './components/BlogPage';
import CredentialsPage from './components/CredentialsPage';
import HealthfloPage from './components/HealthfloPage';
import HealthfloAiPage from './components/HealthfloAiPage';
import AboutPage from './components/AboutPage'; 
import GalleryPage from './components/GalleryPage'; 
import { treatmentsData } from './data/treatments';
import { RevealOnScroll } from './components/RevealOnScroll';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);
  const openBooking = () => setIsBookingOpen(true);

  const handleTreatmentClick = (id: string) => {
    setSelectedTreatmentId(id);
    const routes: Record<string, string> = {
        'dental-implants': 'dental-implants-page',
        'crowns-bridges': 'crowns-bridges-page',
        'braces-orthodontics': 'braces-page',
        'tooth-extraction': 'extraction-page',
        'tooth-fillings': 'fillings-page',
        'invisalign': 'aligner-page',
        'kids-dentistry': 'kids-page',
        'pregnancy-dental-care': 'pregnancy-page',
        'root-canal': 'rct-page',
        'scaling-whitening': 'scaling-page'
    };
    setCurrentPage(routes[id] || 'treatment-detail');
    window.scrollTo(0, 0);
  };

  const offers = [
    { text: "Braces Treatment starting at ₹35,000 only!", icon: Zap },
    { text: "Medical Grade Scaling & Tooth Cleaning at ₹1,500", icon: Sparkles },
    { text: "Premium In-house Clear Aligners at ₹950 per tray", icon: Heart },
    { text: "Limited Slots Available for Implants! Book Now.", icon: Calendar }
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'healthflo-ai': return <HealthfloAiPage onBack={() => setCurrentPage('home')} onBookClick={openBooking} />;
      case 'products': return <Products />;
      case 'treatments': return <AllTreatments onTreatmentClick={handleTreatmentClick} />;
      case 'about': return <AboutPage onBack={() => setCurrentPage('home')} />;
      case 'gallery': return <GalleryPage onBack={() => setCurrentPage('home')} />;
      case 'team': return <Doctors />;
      case 'blog': return <BlogPage />;
      case 'credentials-page': return <CredentialsPage onBack={() => setCurrentPage('home')} />;
      case 'healthflo-page': return <HealthfloPage onBack={() => setCurrentPage('home')} />;
      case 'dental-implants-page': return <DentalImplantsPage onBack={() => setCurrentPage('treatments')} />;
      case 'crowns-bridges-page': return <CrownsBridgesPage onBack={() => setCurrentPage('treatments')} />;
      case 'extraction-page': return <ExtractionPage onBack={() => setCurrentPage('treatments')} />;
      case 'fillings-page': return <FillingsPage onBack={() => setCurrentPage('treatments')} />;
      case 'braces-page': return <BracesPage onBack={() => setCurrentPage('treatments')} />;
      case 'aligner-page': return <InvisalignPage onBack={() => setCurrentPage('treatments')} />;
      case 'kids-page': return <KidsDentistryPage onBack={() => setCurrentPage('treatments')} />;
      case 'pregnancy-page': return <PregnancyCarePage onBack={() => setCurrentPage('treatments')} />;
      case 'rct-page': return <RootCanalPage onBack={() => setCurrentPage('treatments')} />;
      case 'scaling-page': return <ScalingPage onBack={() => setCurrentPage('treatments')} />;
      case 'treatment-detail':
        const t = selectedTreatmentId ? treatmentsData[selectedTreatmentId] : null;
        return t ? <TreatmentDetail treatment={t} onBack={() => setCurrentPage('treatments')} /> : <AllTreatments onTreatmentClick={handleTreatmentClick} />;
      case 'home':
      default:
        return (
          <>
            <Hero onBookClick={openBooking} />
            
            {/* Dedicated News Offer Ticker Below Hero */}
            <div className="w-full bg-slate-900 py-6 relative z-20 overflow-hidden border-y border-white/5">
               <style>{`
                 @keyframes news-scroll-v2 {
                   0% { transform: translateX(0); }
                   100% { transform: translateX(-50%); }
                 }
                 .animate-news-scroll-v2 {
                   animation: news-scroll-v2 40s linear infinite;
                 }
                 .ticker-fade {
                   mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
                 }
               `}</style>
               <div className="flex items-center ticker-fade">
                  <div className="absolute left-6 z-30 bg-blue-600 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-2xl shadow-blue-500/40">
                     <Megaphone size={14} fill="currentColor" /> Live Offers
                  </div>
                  <div className="flex whitespace-nowrap">
                     <div className="flex gap-20 items-center animate-news-scroll-v2">
                        {[...Array(2)].map((_, groupIdx) => (
                          <React.Fragment key={groupIdx}>
                            {offers.map((offer, idx) => (
                              <div key={idx} className="flex items-center gap-5">
                                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-500 border border-white/10">
                                    <offer.icon size={20} />
                                 </div>
                                 <span className="text-lg font-black tracking-tight text-white uppercase opacity-90">
                                   {offer.text}
                                 </span>
                                 <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                              </div>
                            ))}
                          </React.Fragment>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            <RevealOnScroll><div className="max-w-7xl mx-auto px-6 py-20"><div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[3rem] p-10 md:p-20 text-white shadow-2xl relative overflow-hidden group cursor-pointer" onClick={() => setCurrentPage('healthflo-ai')}><div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] group-hover:scale-125 transition-transform duration-1000"></div><div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center"><div><div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md mb-6 border border-white/30 text-xs font-bold uppercase tracking-widest"><Activity size={14}/> Healthflo: Dental OS</div><h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight">AI Clinical <br/> Self-Check.</h2><p className="text-xl text-blue-100 mb-10 font-medium leading-relaxed">Experience the world's most advanced dental copilot. Analyze signs, calculate treatment costs, and get expert clinical guidance in seconds.</p><button className="px-12 py-5 bg-white text-blue-600 rounded-full font-black uppercase text-xs tracking-widest shadow-2xl group-hover:translate-x-2 transition-all flex items-center gap-2">Launch Dental OS <Sparkles size={16}/></button></div><div className="hidden lg:flex justify-center"><div className="w-72 h-72 rounded-[3rem] bg-white/5 backdrop-blur-3xl border border-white/20 flex items-center justify-center relative"><Bot size={120} className="text-white/80 animate-float" /><div className="absolute -top-4 -right-4 w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-900 animate-pulse"><Shield size={32} className="text-white" /></div></div></div></div></div></div></RevealOnScroll>
            <RevealOnScroll><About /></RevealOnScroll>
            <RevealOnScroll><MissionValues /></RevealOnScroll>
            <RevealOnScroll><Services onServiceClick={handleTreatmentClick} /></RevealOnScroll>
            <RevealOnScroll><Gallery /></RevealOnScroll>
            <RevealOnScroll><Doctors /></RevealOnScroll>
            <RevealOnScroll><Testimonials /></RevealOnScroll>
            <RevealOnScroll><FAQ /></RevealOnScroll>
            <RevealOnScroll><Contact /></RevealOnScroll>
            <RevealOnScroll><div onClick={() => setCurrentPage('credentials-page')} className="cursor-pointer"><Credentials /><div className="text-center pb-10 -mt-10"><button className="text-sm font-bold text-blue-600 hover:underline">View All Certificates</button></div></div></RevealOnScroll>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] bg-fixed text-slate-900 dark:text-white flex flex-col font-sans overflow-x-hidden transition-colors duration-500">
      <Header toggleTheme={toggleTheme} isDark={isDark} setPage={setCurrentPage} currentPage={currentPage} onBookClick={openBooking} />
      <main className="flex-grow">{renderContent()}</main>
      <Footer setPage={setCurrentPage} onBookClick={openBooking} />
      <ChatWidget />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
};

export default App;
