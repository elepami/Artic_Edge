import React from 'react';
import { Calendar, Users, MapPin, Phone, Mail, Award, History, Send } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-arctic-900 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-arctic-500/10 blur-[150px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-20 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-arctic-400/10 border border-arctic-400/20 text-arctic-400 text-xs font-bold tracking-widest uppercase mb-6">
            <History className="w-3 h-3" />
            <span>Founded 2018</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Our Legacy is <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-arctic-300 to-white">Frozen in Time.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            What started as a single refrigerated van in North Port has evolved into the region's most trusted partner for high-volume hospitality.
          </p>
        </div>

        {/* History Timeline */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-32">
          <div className="space-y-12">
            <div className="relative pl-8 border-l-2 border-arctic-400/30">
              <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-arctic-400 shadow-[0_0_10px_#22d3ee]"></div>
              <h3 className="text-2xl font-bold text-white mb-2">2018: The Genesis</h3>
              <p className="text-gray-400 leading-relaxed">
                Founders Marcus and Sarah noticed a recurring problem: premium bars were serving $20 cocktails with cloudy, fast-melting ice. The "Arctic-7" filtration process was born in a garage, focusing on density and clarity above all else.
              </p>
            </div>

            <div className="relative pl-8 border-l-2 border-arctic-400/30">
              <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-arctic-400/50"></div>
              <h3 className="text-2xl font-bold text-white mb-2">2020: The Cold Standard</h3>
              <p className="text-gray-400 leading-relaxed">
                During the global shifts, reliability became the ultimate currency. We expanded our fleet to 12 trucks and implemented our 24/7 "Emergency Response" protocol, ensuring no partner ever faced a Friday night without ice.
              </p>
            </div>

            <div className="relative pl-8 border-l-2 border-arctic-400/30">
              <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-arctic-400/50"></div>
              <h3 className="text-2xl font-bold text-white mb-2">Today: The Arctic Edge</h3>
              <p className="text-gray-400 leading-relaxed">
                Serving over 200 venues across the tristate area, we remain family-owned and quality-obsessed. Our ice isn't just a commodity; it's a critical component of our clients' success.
              </p>
            </div>
          </div>

          <div className="glass-panel p-2 rounded-2xl relative group">
             <div className="absolute inset-0 bg-arctic-400/10 rounded-2xl blur-xl group-hover:bg-arctic-400/20 transition-all duration-500"></div>
             <img 
               src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
               alt="Ice Factory" 
               className="rounded-xl relative z-10 w-full h-[400px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute -bottom-6 -right-6 glass-panel p-6 rounded-xl z-20 animate-float border-arctic-400/30">
                <div className="flex items-center space-x-3">
                  <Award className="text-arctic-400 w-8 h-8" />
                  <div>
                    <div className="text-white font-bold">#1 Rated Service</div>
                    <div className="text-gray-400 text-xs uppercase tracking-widest">Hospitality Choice 2024</div>
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-3xl font-bold text-white mb-4">Contact The <span className="text-arctic-400">Dispatch</span></h2>
            <p className="text-gray-400">Our logistics team is active 24/7. Whether it's a routine delivery or a midnight emergency, we are ready.</p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-arctic-900 border border-white/10 flex items-center justify-center group-hover:border-arctic-400 transition-colors">
                  <MapPin className="text-arctic-400 w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Headquarters</div>
                  <div className="text-white">1200 Glacier Way, Suite 400, North Port</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-arctic-900 border border-white/10 flex items-center justify-center group-hover:border-arctic-400 transition-colors">
                  <Phone className="text-arctic-400 w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Dispatch Line</div>
                  <div className="text-white">1-800-ARCTIC-EDG</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-arctic-900 border border-white/10 flex items-center justify-center group-hover:border-arctic-400 transition-colors">
                  <Mail className="text-arctic-400 w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">General Inquiry</div>
                  <div className="text-white">dispatch@thearcticedge.com</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="glass-panel p-8 rounded-2xl border-t border-white/10 relative overflow-hidden">
               {/* Decorative background grid */}
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
               
               <form className="relative z-10 space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-arctic-300 uppercase tracking-wider ml-1">Full Name</label>
                      <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-arctic-400 transition-all" placeholder="E.g. James Bond" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-arctic-300 uppercase tracking-wider ml-1">Subject</label>
                      <select className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-arctic-400 transition-all appearance-none">
                        <option>Partnership Inquiry</option>
                        <option>Support Request</option>
                        <option>Billing Question</option>
                        <option>Emergency Dispatch</option>
                      </select>
                    </div>
                 </div>
                 <div className="space-y-1">
                   <label className="text-xs font-semibold text-arctic-300 uppercase tracking-wider ml-1">Message</label>
                   <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-arctic-400 transition-all" placeholder="How can we help your business stay frosty?"></textarea>
                 </div>
                 <button className="w-full md:w-auto px-10 py-4 bg-arctic-400 text-arctic-900 font-bold rounded-lg hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2 group">
                   <span>Send Message</span>
                   <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 </button>
               </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};