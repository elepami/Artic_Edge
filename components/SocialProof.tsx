import React from 'react';
import { Star, Quote } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-arctic-900 to-black relative" id="reviews">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Main Review */}
          <div className="relative">
             <Quote className="absolute -top-10 -left-6 w-20 h-20 text-arctic-500/10 rotate-180" />
            <div className="relative z-10">
              <div className="flex space-x-1 mb-6 text-arctic-400">
                {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" className="w-6 h-6" />)}
              </div>
              <blockquote className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-8">
                "We used to stress every Friday night. Since switching to The Arctic Edge, we haven't run out once. Their drivers are professional, and the ice is noticeably clearer than the competition."
              </blockquote>
              
              <div className="flex items-center space-x-4">
                <img src="https://picsum.photos/id/447/100/100" alt="Elena R" className="w-14 h-14 rounded-full border-2 border-arctic-400 object-cover" />
                <div>
                  <div className="font-bold text-white text-lg">Elena R.</div>
                  <div className="text-arctic-400 text-sm">General Manager @ The Sapphire Lounge</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
             <div className="glass-panel p-8 rounded-2xl text-center">
                <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Average Rating</div>
             </div>
             <div className="glass-panel p-8 rounded-2xl text-center">
                <div className="text-4xl font-bold text-white mb-2">200+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Venues Served</div>
             </div>
             <div className="glass-panel p-8 rounded-2xl text-center">
                <div className="text-4xl font-bold text-white mb-2">98%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">On-Time Rate</div>
             </div>
             <div className="glass-panel p-8 rounded-2xl text-center">
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Support</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};