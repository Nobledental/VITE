import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    { id: '1', name: 'Sahana Rao', location: 'Tellapur', rating: 5, text: "Visited from Tellapur for a same-day root canal. The microscopic setup and courteous staff made the procedure painless and fast." },
    { id: '2', name: 'Anjali R.', location: 'Tellapur', rating: 5, text: "Absolutely painless root canal — done in a single visit!" },
    { id: '3', name: 'Rahul M.', location: 'Gachibowli', rating: 4, text: "Clear Invisalign plan with 3D simulation. Amazing clarity." },
    { id: '4', name: 'Kavitha S.', location: 'Nallagandla', rating: 5, text: "My child loved the brushing demo video — very kid-friendly!" },
    { id: '5', name: 'Sandeep K.', location: 'Financial District', rating: 5, text: "Implant placed the same day as extraction — smooth & precise." },
    { id: '6', name: 'Meena R.', location: 'Serilingampally', rating: 5, text: "Emergency appointment at 9 PM saved me from unbearable pain." },
  ];

  // Duplicate for infinite scroll loop
  const displayReviews = [...reviews, ...reviews];

  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <h2 className="text-blue-600 dark:text-cyan-400 font-bold tracking-widest text-xs uppercase mb-3">Patient Stories</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Verified Reviews</h3>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden mask-gradient-x">
        <div className="flex animate-scroll hover:animate-paused gap-6 w-max pl-6">
          {displayReviews.map((review, idx) => (
            <div 
              key={`${review.id}-${idx}`} 
              className="w-[320px] md:w-[400px] flex-shrink-0 bg-white dark:bg-slate-900/40 p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-xl dark:hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex gap-1 text-blue-500 dark:text-cyan-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-slate-300 dark:text-slate-700" : ""} />
                ))}
              </div>
              
              <blockquote className="text-slate-600 dark:text-slate-300 mb-6 text-sm leading-relaxed min-h-[80px]">
                "{review.text}"
              </blockquote>
              
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 dark:from-cyan-500 dark:to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {review.name.charAt(0)}
                 </div>
                 <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">{review.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{review.location}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;