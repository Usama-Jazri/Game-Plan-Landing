import React from 'react';
import { AlertCircle, Clock, Target, Zap } from 'lucide-react';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: AlertCircle,
      title: "Vague Guidance",
      description: "Generic advice leads to confusion, not clarity."
    },
    {
      icon: Clock,
      title: "No Real Progress",
      description: "Busywork feels like progress, but never moves the needle."
    },
    {
      icon: Target,
      title: "Lack of Accountability",
      description: "Without true support, consistency is impossible."
    },
    {
      icon: Zap,
      title: "Overwhelm & Frustration",
      description: "Complicated tools leave you more lost than before."
    }
  ];

  return (
    <section className="bg-eerie-black py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Tired of Busywork & Broken Promises?
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            You've tried the generic apps, the endless to-do lists, the vague advice. But if you're still feeling stuck, overwhelmed, or just <em className="text-aquamarine">average</em>, it's not you. It's the system.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-midnight-green/50 border border-gray-700 rounded-lg p-6 text-center hover:border-aquamarine/30 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <problem.icon className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{problem.title}</h3>
              <p className="text-gray-400 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;