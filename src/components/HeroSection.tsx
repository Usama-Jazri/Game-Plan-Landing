import React from 'react';
import { Play, ArrowRight, Zap } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-midnight-green to-eerie-black flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-aquamarine rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-old-gold rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-20 items-center">
          {/* Left Column - Content (2/3 width) */}
          <div className="lg:col-span-2 text-center lg:text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-aquamarine/10 border border-aquamarine/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-aquamarine" />
              <span className="text-aquamarine font-medium text-sm">Unlock Elite Performance</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
  Master the{' '}
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-aquamarine to-old-gold">
    Hidden
  </span>
  <br />
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-aquamarine to-old-gold">
    Systems
  </span>{' '}
  of the
  <br />
  Hyper-Successful
</h1>
            
            <div className="mb-8">
              <p className="text-xl text-aquamarine font-semibold mb-4">
                Cut through busywork. Focus on impact. Achieve extraordinary results.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Game Plan distills the proven methodologies used by the world's most disciplined and successful individuals, now accessible to you.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group bg-aquamarine hover:bg-aquamarine-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-aquamarine/25 flex items-center justify-center gap-2">
                Get Free Access
              </button>
              <button className="group border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-white/5 flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>
          </div>
          
          {/* Right Column - App Mockup (1/3 width) */}
          <div className="lg:col-span-1 relative animate-slide-up">
            <div className="relative mx-auto w-80 h-[500px] bg-gradient-to-br from-gray-900 to-black rounded-3xl p-3 shadow-2xl animate-glow">
              <div className="w-full h-full bg-eerie-black rounded-2xl overflow-hidden">
                {/* Phone Screen Content */}
                <div className="bg-midnight-green p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-white font-bold text-xl">Game Plan</h2>
                    <div className="w-8 h-8 bg-aquamarine rounded-full flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="bg-dark-green/50 border border-aquamarine/20 rounded-lg p-4">
                      <h3 className="text-aquamarine font-semibold mb-2">Daily Checklist</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-aquamarine rounded-full"></div>
                          <span className="text-white text-sm">Morning routine</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-gray-500 rounded-full"></div>
                          <span className="text-gray-400 text-sm">Strategic review</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-old-gold/10 border border-old-gold/20 rounded-lg p-4">
                      <h3 className="text-old-gold font-semibold mb-2">Elista AI</h3>
                      <p className="text-white text-sm">"Great progress today! Ready for tomorrow's challenge?"</p>
                    </div>
                    
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                      <h3 className="text-white font-semibold mb-2">Protocols</h3>
                      <p className="text-gray-400 text-sm">Wealth Building • Health Optimization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;