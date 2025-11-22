import React from 'react';
import { CheckCircle, Zap, Brain } from 'lucide-react';

const SolutionSection: React.FC = () => {
  const pillars = [
    {
      icon: CheckCircle,
      title: "Clarity & Proven Systems",
      description: "Access the precise methodologies used by elite performers."
    },
    {
      icon: Zap,
      title: "Meaningful Progress",
      description: "Features designed to ensure every action creates real-world impact."
    },
    {
      icon: Brain,
      title: "AI-Powered Accountability",
      description: "Your personal strategic partner, Elista, keeps you relentlessly on track."
    }
  ];

  return (
    <section className="bg-gradient-to-br from-midnight-green to-dark-green py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-aquamarine/5 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-old-gold/5 rounded-full filter blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Game Plan: Your Proven System for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aquamarine to-old-gold">
              Unrivaled Success
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
            This isn't another productivity app. Game Plan is the distilled wisdom of hyper-achievers, engineered into a powerful, intuitive system that provides:
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className="bg-black/20 backdrop-blur-sm border border-aquamarine/20 rounded-xl p-8 text-center hover:border-aquamarine/40 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-20 h-20 bg-aquamarine/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <pillar.icon className="w-10 h-10 text-aquamarine" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{pillar.title}</h3>
              <p className="text-gray-300 leading-relaxed text-lg">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;