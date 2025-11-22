import React from 'react';
import { CheckSquare, FileText, Brain, StickyNote, DollarSign, Newspaper, Crown } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: CheckSquare,
      title: "Master Unshakeable Consistency. Effortlessly.",
      subtitle: "Daily Checklist",
      description: "Build daily momentum without relying on willpower. The Game Plan Checklist ensures your critical actions become ingrained habits, just like the top 1%.",
      highlight: false
    },
    {
      icon: FileText,
      title: "Engineer Sustainable Habits & Systems.",
      subtitle: "Protocols",
      description: "Move beyond quick fixes. Game Plan Protocols provide structured, repeatable frameworks for long-term growth, wealth building, and personal mastery.",
      highlight: false
    },
    {
      icon: Brain,
      title: "Your Elite AI Accountability Partner.",
      subtitle: "Elista (AI Companion)",
      description: "This is your unfair advantage. Elista provides personalized challenge, unwavering support, and crucial consistency tracking – like having a personal performance coach, 24/7. (Unlimited access in Pro).",
      highlight: true
    },
    {
      icon: StickyNote,
      title: "Free Your Mind, Organize Your Genius.",
      subtitle: "Notes",
      description: "Declutter your thoughts and capture insights. Game Plan's intuitive Notes feature acts as your personal knowledge base, ensuring no brilliant idea is ever lost.",
      highlight: false
    },
    {
      icon: DollarSign,
      title: "Build Wealth, Simplified. (Pro Exclusive)",
      subtitle: "Budget",
      description: "Go beyond basic tracking. Game Plan's integrated Budget tool focuses on wealth creation, providing clear insights without the clunkiness of spreadsheets.",
      highlight: false,
      isPro: true
    },
    {
      icon: Newspaper,
      title: "Cut Through Noise, Stay Ahead. (Pro Exclusive)",
      subtitle: "Curated News",
      description: "Stop sifting. Game Plan's curated news delivers only the most relevant, high-impact information for ambitious individuals, saving you time and keeping you informed.",
      highlight: false,
      isPro: true
    }
  ];

  return (
    <section className="bg-eerie-black py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            The Engines of Success
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover how Game Plan's features deliver transformative results through proven methodologies
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`relative rounded-xl p-8 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up ${
                feature.highlight 
                  ? 'bg-gradient-to-br from-aquamarine/10 to-aquamarine/5 border-2 border-aquamarine/30 hover:border-aquamarine/50' 
                  : feature.isPro
                  ? 'bg-gradient-to-br from-old-gold/10 to-old-gold/5 border border-old-gold/20 hover:border-old-gold/40'
                  : 'bg-midnight-green/50 border border-gray-700 hover:border-aquamarine/30'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {feature.isPro && (
                <div className="absolute top-4 right-4">
                  <Crown className="w-6 h-6 text-old-gold" />
                </div>
              )}
              
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  feature.highlight 
                    ? 'bg-aquamarine/20' 
                    : feature.isPro 
                    ? 'bg-old-gold/20' 
                    : 'bg-white/10'
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.highlight 
                      ? 'text-aquamarine' 
                      : feature.isPro 
                      ? 'text-old-gold' 
                      : 'text-white'
                  }`} />
                </div>
                
                <div className="flex-1">
                  <div className="mb-3">
                    <h4 className={`text-sm font-semibold mb-1 ${
                      feature.highlight 
                        ? 'text-aquamarine' 
                        : feature.isPro 
                        ? 'text-old-gold' 
                        : 'text-gray-400'
                    }`}>
                      {feature.subtitle}
                    </h4>
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;