import React from 'react';

const marqueeItems = [
  'FLUTTER DEVELOPMENT',
  'ARTIFICIAL INTELLIGENCE',
  'PYTHON AUTOMATION',
  'FIREBASE BACKEND',
  'n8n WORKFLOWS',
  'REST APIs',
  'GENERATIVE AI',
  'MOBILE UX/UI',
];

export const ProjectMarquee: React.FC = () => {
  return (
    <div className="w-full bg-gradient-to-r from-indigo-950/40 via-purple-900/30 to-slate-900/40 border-y border-white/10 py-5 overflow-hidden backdrop-blur-md">
      <div className="animate-marquee flex items-center whitespace-nowrap gap-10">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="text-sm font-extrabold font-mono tracking-widest text-gray-300 hover:text-cyan-400 transition-colors">
              {item}
            </span>
            <span className="text-indigo-500 font-bold text-lg">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};
