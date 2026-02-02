import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      alert("Slot Secured! We'll be in touch shortly.");
    }, 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.pexels.com/photos/1304541/pexels-photo-1304541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          className="w-full h-full object-cover opacity-60"
        >
          {/* Fallback to a high-quality ice video */}
          <source src="https://videos.pexels.com/video-files/855079/855079-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        
        {/* Gradient Overlay for the "Deep Navy" feel and text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-arctic-900 via-arctic-900/80 to-arctic-900/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-arctic-900"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-arctic-500 rounded-full blur-[150px] opacity-10 animate-float"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-arctic-400/10 border border-arctic-400/20 text-arctic-400 text-xs font-bold tracking-widest uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-arctic-400 animate-pulse"></span>
            <span>24/7 Commercial Deployment</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white">
            The Ice You Need, <br />
            Exactly When You <span className="text-transparent bg-clip-text bg-gradient-to-r from-arctic-300 to-white">Need It.</span>
          </h1>
          
          <div className="relative">
            <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed border-l-2 border-arctic-400 pl-6">
              You’ve got enough to worry about. Whether you’re running a high-volume restaurant or planning the event of the year, the last thing you should check is the ice bin. 
            </p>
            <p className="mt-4 text-gray-400 text-base max-w-lg">
              At <span className="text-white font-semibold">The Arctic Edge</span>, we provide triple-filtered, long-lasting ice with a delivery schedule that respects your clock. We don’t just drop off bags; we ensure your business never misses a beat.
            </p>
            <p className="mt-2 text-arctic-400 text-sm italic font-medium">
              (Because a Meltdown Isn’t an Option.)
            </p>
          </div>

          <div className="flex items-center space-x-6 pt-4">
             <div className="flex -space-x-4">
               {[1,2,3].map(i => (
                 <img key={i} src={`https://picsum.photos/id/${150 + i}/100/100`} alt="client" className="w-10 h-10 rounded-full border-2 border-arctic-900" />
               ))}
             </div>
             <p className="text-sm text-gray-400">Trusted by <span className="text-white font-semibold">200+</span> venues</p>
          </div>
        </div>

        {/* Floating Card Form */}
        <div className="lg:ml-auto w-full max-w-md animate-float relative group">
          
          {/* Video CTA Context */}
          <div className="absolute -inset-1 bg-gradient-to-r from-arctic-400 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="glass-panel p-8 rounded-2xl shadow-2xl shadow-arctic-500/20 border-t border-white/10 relative overflow-hidden backdrop-blur-xl">
            {/* Gloss shine effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Secure My Slot</h3>
                <p className="text-gray-400 text-xs mt-1">Priority routing for new partners.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                 <Play className="w-4 h-4 text-arctic-400 fill-arctic-400" />
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-arctic-300 uppercase tracking-wider ml-1">Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full bg-arctic-900/60 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-arctic-400 focus:ring-1 focus:ring-arctic-400 transition-all backdrop-blur-sm"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-semibold text-arctic-300 uppercase tracking-wider ml-1">Business Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@yourbar.com"
                  required
                  className="w-full bg-arctic-900/60 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-arctic-400 focus:ring-1 focus:ring-arctic-400 transition-all backdrop-blur-sm"
                />
              </div>

              <button 
                type="submit"
                disabled={submitted}
                className="w-full group bg-white text-arctic-900 font-bold py-4 rounded-lg hover:bg-arctic-100 transition-all duration-300 flex items-center justify-center space-x-2 mt-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Secure My Delivery Slot</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};