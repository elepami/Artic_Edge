import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProp } from './components/ValueProp';
import { SocialProof } from './components/SocialProof';
import { IceAssistant } from './components/IceAssistant';
import { AboutPage } from './components/AboutPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'about'>('home');

  // Scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  return (
    <div className="bg-arctic-900 min-h-screen font-sans selection:bg-arctic-400 selection:text-black">
      <Navbar onNavigate={(view) => setCurrentView(view)} currentView={currentView} />
      
      <main className="transition-all duration-500">
        {currentView === 'home' ? (
          <div className="animate-fade-in">
            <Hero />
            <ValueProp />
            <SocialProof />
          </div>
        ) : (
          <AboutPage />
        )}
      </main>
      
      <IceAssistant />
      
      <footer className="bg-black py-12 border-t border-white/10 text-center relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-arctic-400/20 flex items-center justify-center">
               <div className="w-4 h-4 bg-arctic-400 rotate-45"></div>
            </div>
            <span className="text-white font-bold tracking-tighter uppercase">Arctic Edge Co.</span>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} The Arctic Edge. All Rights Reserved. Stay Frosty.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;