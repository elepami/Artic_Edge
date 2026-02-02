import React from 'react';
import { Truck, Droplets, Clock, ShieldCheck } from 'lucide-react';

export const ValueProp: React.FC = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-arctic-400" />,
      title: "Optimized Logistics",
      desc: "Our routing algorithms ensure ice arrives before the melt, even in mid-summer traffic."
    },
    {
      icon: <Droplets className="w-8 h-8 text-arctic-400" />,
      title: "Triple-Filtered Purity",
      desc: "Crystal clear aesthetics for premium cocktails. No clouds, no taste, just cold."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-arctic-400" />,
      title: "Peace of Mind",
      desc: "A broken ice machine shouldn't sink your service. We are your reliable backup."
    },
    {
      icon: <Truck className="w-8 h-8 text-arctic-400" />,
      title: "24/7 Deployment",
      desc: "Sudden rush? Heatwave? We deploy fleets day and night to keep you stocked."
    }
  ];

  return (
    <section className="bg-arctic-900 py-24 relative overflow-hidden" id="about">
       {/* Ambient glow */}
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-arctic-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            You aren't just buying frozen water; <br />
            <span className="text-arctic-400">you're buying peace of mind.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            We know that a broken ice machine or a sudden rush can sink a Friday night service. 
            That’s why our logistics are optimized for speed, our water is triple-filtered for purity, 
            and our service is built on one rule: The ice arrives before the melt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors duration-300 border-t border-white/5">
              <div className="mb-4 p-3 bg-arctic-900/50 w-fit rounded-lg border border-white/5 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};