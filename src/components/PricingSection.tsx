import React from 'react';
import { Check, Crown, Zap, ArrowRight } from 'lucide-react';

const PricingSection: React.FC = () => {
  const freeFeatures = [
    "Core Daily Checklist",
    "Intro to Protocols",
    "Basic Elista Access",
    "Limited Notes"
  ];

  const proFeatures = [
    "Everything in Essentials PLUS:",
    "Unlimited Elista Accountability",
    "Advanced Protocols",
    "Integrated Budget Tool",
    "Curated News Feed",
    "Unlimited Notes",
    "Priority Support"
  ];

  return (
    <section className="bg-eerie-black py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Choose Your Path to Peak Performance
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Start free, unlock your potential, and upgrade to access the full power of the Game Plan system.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="bg-midnight-green/50 border border-gray-700 rounded-2xl p-8 hover:border-aquamarine/30 transition-all duration-300 animate-slide-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Game Plan Essentials</h3>
              <div className="text-4xl font-bold text-aquamarine mb-4">Free</div>
              <p className="text-gray-400">Get started with core features</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-aquamarine flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className="w-full bg-aquamarine hover:bg-aquamarine-600 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-aquamarine/25 flex items-center justify-center gap-2">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          {/* Pro Plan */}
          <div className="relative bg-gradient-to-br from-old-gold/10 to-old-gold/5 border-2 border-old-gold/30 rounded-2xl p-8 hover:border-old-gold/50 transition-all duration-300 animate-slide-up hover:scale-105">
            {/* Pro Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-old-gold text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                <Crown className="w-4 h-4" />
                MOST POPULAR
              </div>
            </div>
            
            <div className="text-center mb-8 pt-4">
              <h3 className="text-2xl font-bold text-white mb-2">
                Game Plan <span className="text-old-gold">Pro</span>
              </h3>
              <div className="text-4xl font-bold text-old-gold mb-2">$29<span className="text-xl text-gray-400">/month</span></div>
              <p className="text-gray-400">Unlock your full potential</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              {proFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-old-gold flex-shrink-0" />
                  <span className={`${index === 0 ? 'text-old-gold font-semibold' : 'text-gray-300'}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            
            <button className="w-full bg-old-gold hover:bg-old-gold-600 text-black py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-old-gold/25 flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
              Unlock Game Plan Pro
            </button>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-400">
            No contracts. Cancel anytime. 30-day money-back guarantee.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;