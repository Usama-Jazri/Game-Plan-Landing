import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';

const FinalCTASection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-midnight-green via-dark-green to-eerie-black py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-aquamarine/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-old-gold/10 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-3 bg-aquamarine/10 border border-aquamarine/20 rounded-full px-6 py-3 mb-8">
            <Zap className="w-5 h-5 text-aquamarine" />
            <span className="text-aquamarine font-semibold">Your Moment Is Now</span>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            Ready to Transform Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aquamarine to-old-gold">
              Trajectory?
            </span>
          </h2>
          
          <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Stop wishing for success. Start building it with the proven systems of the elite.{' '}
            <span className="text-aquamarine font-semibold">Your Game Plan begins now.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-aquamarine hover:bg-aquamarine-600 text-white px-12 py-6 rounded-xl font-bold text-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-aquamarine/30 flex items-center gap-3 animate-glow">
              Start Your Game Plan
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                Join 10,000+ high achievers already using Game Plan
              </p>
              <div className="flex justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-old-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;