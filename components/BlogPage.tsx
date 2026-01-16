
import React, { useState, useEffect } from 'react';
import { ArrowRight, Clock, User, Share2, Heart, Search, BookOpen, Sparkles, Filter, Bookmark } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const BlogPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogs = [
    {
      id: 1,
      category: "Science",
      title: "The Molecular Science of Teeth Whitening: Beyond the Surface",
      excerpt: "Understanding how hydrogen peroxide molecules penetrate enamel to break down organic stains without compromising tooth density.",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200",
      author: "Dr. Dhivakaran MDS",
      date: "Feb 12, 2025",
      readTime: "8 min read",
      featured: true,
      tags: ['Cosmetic', 'Biology']
    },
    {
      id: 2,
      category: "Innovation",
      title: "Why Zeiss Microscopes are the Gold Standard for Endodontics",
      excerpt: "How 25x magnification reveals hidden accessory canals (MB2) that traditional methods often miss, ensuring 99.9% clinical success.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Roger Ronaldo",
      date: "Jan 28, 2025",
      readTime: "5 min read",
      tags: ['Tech', 'Endodontics']
    },
    {
      id: 3,
      category: "Pediatrics",
      title: "Neurological Foundations of a 'No-Tears' Dental Visit",
      excerpt: "The psychology of 'Tell-Show-Do' and how positive early dental experiences prevent lifelong odontophobia.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Deepak",
      date: "Jan 15, 2025",
      readTime: "6 min read",
      tags: ['Psychology', 'Kids']
    },
    {
      id: 4,
      category: "Cosmetics",
      title: "Minimal-Prep Veneers: The Art of Enamel Preservation",
      excerpt: "Exploring the workflow of 0.3mm porcelain shells and why keeping as much natural enamel as possible is the goal of modern aesthetics.",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Thikvijay",
      date: "Dec 22, 2024",
      readTime: "7 min read",
      tags: ['Aesthetics', 'Restorative']
    },
    {
      id: 5,
      category: "Hygiene",
      title: "Biofilm Secrets: Why Regular Brushing isn't Enough",
      excerpt: "Exploring Guided Biofilm Therapy (GBT) and why ultrasonic waves are necessary to reset your oral microbiome every 6 months.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Idhaya",
      date: "Dec 05, 2024",
      readTime: "4 min read",
      tags: ['Preventive', 'Hygiene']
    }
  ];

  const categories = ["All", "Science", "Innovation", "Pediatrics", "Cosmetics", "Hygiene"];

  const filteredBlogs = blogs.filter(b => 
    (activeTab === 'All' || b.category === activeTab) &&
    (b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 dark:bg-[#0B1019] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Editorial Header */}
        <header className="text-center mb-24 relative">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-bold tracking-[0.3em] text-[10px] uppercase mb-6">
              <BookOpen size={16}/> The Noble Journal
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-[0.85]">
              Modern <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400">Oral Science.</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Clinical breakthroughs, surgical insights, and patient education directly from our board of surgeons.
            </p>
          </RevealOnScroll>

          {/* Integrated Search */}
          <div className="mt-12 max-w-xl mx-auto relative group">
             <input 
                type="text" 
                placeholder="Search the journal (e.g. 'Microscope')..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2rem] py-5 px-14 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm group-hover:shadow-md dark:text-white"
             />
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={22}/>
          </div>
        </header>

        {/* Featured Editorial Section */}
        {!searchQuery && activeTab === 'All' && blogs.filter(b => b.featured).map(post => (
          <RevealOnScroll key={post.id} className="mb-24">
            <div className="group relative h-[600px] rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-white/5 cursor-pointer">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-10 md:p-20 text-white">
                <div className="flex items-center gap-4 mb-8">
                    <span className="px-5 py-2 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">Featured Article</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200">{post.readTime}</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-black mb-8 max-w-4xl leading-[1] tracking-tighter">{post.title}</h2>
                <div className="flex flex-wrap items-center gap-8 text-sm text-slate-300 font-bold">
                  <div className="flex items-center gap-3"><User size={20} className="text-blue-400" /> {post.author}</div>
                  <div className="flex items-center gap-3"><Clock size={20} className="text-blue-400" /> {post.date}</div>
                  <button className="flex items-center gap-2 hover:text-white transition-colors"><Share2 size={20} /> Share</button>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        ))}

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                activeTab === cat 
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl scale-105 border-transparent' 
                : 'bg-white dark:bg-white/5 text-slate-500 border border-slate-200 dark:border-white/10 hover:border-blue-500/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article Feed */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
           {filteredBlogs.filter(b => searchQuery || activeTab !== 'All' || !b.featured).map(post => (
             <RevealOnScroll key={post.id}>
                <div className="bg-white dark:bg-[#151b2b] rounded-[3rem] overflow-hidden border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl transition-all duration-700 group cursor-pointer flex flex-col h-full hover:-translate-y-2">
                  <div className="relative h-64 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 dark:bg-black/80 backdrop-blur text-[9px] font-black uppercase tracking-widest rounded-xl shadow-lg dark:text-white">
                        {post.category}
                    </div>
                    <button className="absolute top-6 right-6 w-10 h-10 bg-white/90 dark:bg-black/80 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors opacity-0 group-hover:opacity-100">
                        <Bookmark size={18} />
                    </button>
                  </div>
                  <div className="p-10 flex flex-col flex-1">
                    <div className="flex gap-2 mb-6">
                        {post.tags.map(t => (
                            <span key={t} className="text-[9px] font-black text-blue-500 uppercase tracking-widest">#{t}</span>
                        ))}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors leading-tight tracking-tight">{post.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 flex-1 leading-relaxed font-medium">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between pt-8 border-t border-slate-50 dark:border-white/5">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-blue-600 dark:text-cyan-400 font-black text-[10px]">
                            {post.author.charAt(4)}
                         </div>
                         <div>
                            <div className="text-[10px] font-black text-slate-900 dark:text-white leading-none mb-1">{post.author}</div>
                            <div className="text-[9px] font-bold text-slate-400 leading-none uppercase tracking-widest">{post.readTime}</div>
                         </div>
                      </div>
                      <div className="flex gap-4 text-slate-400">
                        <Heart size={18} className="hover:text-red-500 transition-colors" />
                        <Share2 size={18} className="hover:text-blue-500 transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
             </RevealOnScroll>
           ))}
        </div>

        {/* Global Newsletter Section */}
        <RevealOnScroll className="mt-32">
           <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
              <div className="relative z-10 max-w-3xl mx-auto">
                 <div className="inline-flex items-center gap-2 mb-8">
                    <Sparkles className="text-yellow-400" fill="currentColor" size={24} />
                    <span className="text-xs font-black uppercase tracking-[0.4em]">Stay Informed</span>
                 </div>
                 <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter leading-[0.9]">The Dental <br/> Intelligence.</h2>
                 <p className="text-blue-100 text-lg mb-12 font-medium leading-relaxed">
                    Get surgical insights, case studies, and clinical protocols delivered once a month to your inbox. No spam, just science.
                 </p>
                 <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                    <input 
                        type="email" 
                        placeholder="Expert email address..." 
                        className="flex-1 bg-white/10 border border-white/20 rounded-2xl py-5 px-8 text-white placeholder-blue-200 outline-none focus:ring-2 focus:ring-white transition-all text-sm font-bold" 
                    />
                    <button className="px-12 py-5 bg-white text-blue-600 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 active:scale-95 transition-all shadow-xl">
                        Join Faculty
                    </button>
                 </form>
              </div>
           </div>
        </RevealOnScroll>

      </div>
    </div>
  );
};

export default BlogPage;
