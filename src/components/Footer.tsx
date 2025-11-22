import React from 'react';
import { Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <div className="w-8 h-8 bg-aquamarine rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-xl">Game Plan</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-aquamarine transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-aquamarine transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-aquamarine transition-colors">Support</a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Game Plan. All rights reserved. Built for the hyper-ambitious.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;