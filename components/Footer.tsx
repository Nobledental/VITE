
import React from 'react';
import { Activity, Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, ExternalLink, Twitter, ChevronRight, CreditCard } from 'lucide-react';

interface FooterProps {
    setPage?: (page: string) => void;
    onBookClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ setPage, onBookClick }) => {
  const handleLinkClick = (e: React.MouseEvent, page: string) => {
    if (setPage) {
        e.preventDefault();
        setPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-slate-50 dark:bg-[#020617] text-slate-500 dark:text-slate-400 overflow-hidden font-sans transition-colors duration-500 pt-32 pb-20 border-t border-slate-200 dark:border-white/5">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-[10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-0 right-[10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-4 space-y-10">
               <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                  <div className="relative">
                    <img src="/images/dentalcare.nallagandla.png" alt="Noble Dental Care" className="relative w-14 h-12 object-contain" />
                  </div>
                  <div className="flex flex-col">
                     <span className="font-black text-2xl tracking-tight leading-none uppercase">Noble</span>
                     <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">Dental Care</span>
                  </div>
               </div>
               <p className="text-lg text-slate-500 leading-relaxed font-medium">Providing precision-engineered oral solutions and ethical surgical care to the families of Hyderabad since 2007.</p>
               <div className="flex gap-4">
                  <button onClick={onBookClick} className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">Reserve Session</button>
                  <a href="tel:+918610425342" className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl border border-blue-100 dark:border-blue-800/30"><Phone size={20}/></a>
               </div>
            </div>

            <div className="lg:col-span-2">
               <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-[0.4em] mb-10">Gateway</h4>
               <ul className="space-y-4">
                  {[
                    { name: 'Philosophy', id: 'about' },
                    { name: 'Archives', id: 'gallery' },
                    { name: 'Clinical Team', id: 'team' },
                    { name: 'Pharmacy', id: 'products' },
                    { name: 'Expert Journal', id: 'blog' }
                  ].map((item) => (
                     <li key={item.id}>
                        <a href={`#${item.id}`} onClick={(e) => handleLinkClick(e, item.id)} className="text-sm font-bold hover:text-blue-600 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="text-blue-500 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all"/> {item.name}</a>
                     </li>
                  ))}
               </ul>
            </div>

            <div className="lg:col-span-3">
               <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-[0.4em] mb-10">Expertise</h4>
               <ul className="space-y-4">
                  {['Dental Implants', 'Micro-RCT', 'Invisalign', 'Kids Dentistry', 'Smile Design'].map((item) => (
                     <li key={item}>
                        <a href="#treatments" onClick={(e) => handleLinkClick(e, 'treatments')} className="text-sm font-bold hover:text-blue-600 transition-colors flex items-center gap-2 group"><ChevronRight size={14} className="text-blue-500 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all"/> {item}</a>
                     </li>
                  ))}
               </ul>
            </div>

            <div className="lg:col-span-3">
               <h4 className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-[0.4em] mb-10">Facility</h4>
               <div className="rounded-3xl overflow-hidden h-40 mb-6 border border-slate-200 dark:border-white/5 relative group">
                  <iframe title="Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7647515788543!2d78.3059953759854!3d17.473963183366812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93e36f4d1a5d%3A0xd8c1f2a189d7f5cc!2sNoble%20Dental%20Care!5e0!3m2!1sen!2sin!4v1699271020999!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0, filter: 'grayscale(1)' }} loading="lazy"></iframe>
                  <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors"></div>
               </div>
               <p className="text-xs font-bold leading-relaxed">Nallagandla Main Road, ICA Building,<br/>Hyderabad, TS – 500019</p>
            </div>
         </div>

         <div className="pt-12 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">&copy; {new Date().getFullYear()} Noble Dental Group • Nallagandla Center</div>
            <div className="flex gap-8">
               {['Instagram', 'Youtube', 'Linkedin', 'Twitter'].map(s => (
                 <a key={s} href="#" className="text-[10px] font-black uppercase text-slate-400 hover:text-blue-600 tracking-widest transition-colors">{s}</a>
               ))}
            </div>
         </div>
      </div>
    </footer>
  );
};

export default Footer;
