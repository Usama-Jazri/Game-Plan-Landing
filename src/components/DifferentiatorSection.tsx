import React from 'react';
import { TrendingUp, Award } from 'lucide-react';

const DifferentiatorSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-midnight-green via-dark-green to-midnight-green py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-aquamarine/5 rounded-full filter blur-3xl"></div>
      
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-3 bg-old-gold/10 border border-old-gold/20 rounded-full px-6 py-3 mb-8">
            <Award className="w-5 h-5 text-old-gold" />
            <span className="text-old-gold font-semibold">The Elite Difference</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">
            You've Tried the Apps.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aquamarine to-old-gold">
              Now, Experience The System.
            </span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Most tools give you features. Game Plan gives you a <em className="text-aquamarine font-semibold">proven methodology</em>. It's the synthesis of elite performance principles with cutting-edge AI, delivering not just tasks, but{' '}
              <strong className="text-old-gold">tangible, transformative results</strong>. This is the edge you've been searching for.
            </p>
            
            <div className="bg-black/20 backdrop-blur-sm border border-aquamarine/20 rounded-xl p-8 inline-block">
              <div className="flex items-center justify-center gap-3 mb-4">
                <TrendingUp className="w-8 h-8 text-aquamarine" />
                <span className="text-2xl font-bold text-white">Insights from 100+ Top Performers</span>
              </div>
              <p className="text-gray-400 italic">
                "The methodologies that separate the exceptional from the average, now systematized for your success."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentiatorSection;