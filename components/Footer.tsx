
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-slate-400 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} MarketAI. All rights reserved.</p>
          <p className="text-sm">A Fictional Marketplace built with React, Tailwind, and Gemini API</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
