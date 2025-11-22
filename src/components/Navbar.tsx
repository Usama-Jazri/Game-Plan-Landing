import React from 'react';
import { Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-6">
      <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-aquamarine rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-xl">Game Plan</span>
          </div>
          
          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-aquamarine transition-colors duration-300 font-medium">
              Log In
            </button>
            <button className="bg-aquamarine hover:bg-aquamarine-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;