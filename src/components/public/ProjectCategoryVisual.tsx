import React from 'react';

interface ProjectCategoryVisualProps {
  category: string;
}

export const ProjectCategoryVisual: React.FC<ProjectCategoryVisualProps> = ({ category }) => {
  const cat = category.toLowerCase();

  if (cat.includes('ai') || cat.includes('ml')) {
    return (
      <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-2 rounded-xl bg-zinc-950/85 border border-indigo-500/40 backdrop-blur-md flex items-center gap-2.5 shadow-xl">
        <svg width="32" height="22" viewBox="0 0 32 22" className="text-indigo-400">
          <line x1="4" y1="6" x2="16" y2="11" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="4" y1="16" x2="16" y2="11" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="16" y1="11" x2="28" y2="6" stroke="#00D9FF" strokeOpacity="0.7" strokeWidth="1.2" />
          <line x1="16" y1="11" x2="28" y2="16" stroke="#00D9FF" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="4" cy="6" r="2.5" fill="currentColor" className="animate-pulse" />
          <circle cx="4" cy="16" r="2.5" fill="currentColor" />
          <circle cx="16" cy="11" r="3" fill="#00D9FF" className="animate-pulse" />
          <circle cx="28" cy="6" r="2.5" fill="#7C5CFF" />
          <circle cx="28" cy="16" r="2.5" fill="#7C5CFF" />
        </svg>
        <span className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-wider">
          NEURAL GRAPH
        </span>
      </div>
    );
  }

  if (cat.includes('flutter') || cat.includes('mobile')) {
    return (
      <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-2 rounded-xl bg-zinc-950/85 border border-cyan-500/40 backdrop-blur-md flex items-center gap-2.5 shadow-xl">
        <div className="w-5 h-7 rounded-md border border-cyan-400/80 bg-cyan-500/10 flex flex-col justify-between p-0.5 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
          <div className="w-2 h-0.5 bg-cyan-400/70 mx-auto rounded-full" />
          <div className="space-y-0.5">
            <div className="w-full h-1 bg-cyan-400/50 rounded-sm" />
            <div className="w-2/3 h-1 bg-indigo-400/50 rounded-sm" />
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
          MOBILE 3D SHELL
        </span>
      </div>
    );
  }

  if (cat.includes('python')) {
    return (
      <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-2 rounded-xl bg-zinc-950/85 border border-amber-500/40 backdrop-blur-md flex items-center gap-2.5 shadow-xl">
        <div className="flex items-end gap-1 h-5">
          <span className="w-1 h-2 bg-amber-400 rounded-t animate-pulse" />
          <span className="w-1 h-4 bg-cyan-400 rounded-t" />
          <span className="w-1 h-3 bg-indigo-400 rounded-t animate-pulse" />
          <span className="w-1 h-5 bg-emerald-400 rounded-t" />
        </div>
        <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider">
          DATA PIPELINE
        </span>
      </div>
    );
  }

  if (cat.includes('automation')) {
    return (
      <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-2 rounded-xl bg-zinc-950/85 border border-emerald-500/40 backdrop-blur-md flex items-center gap-2.5 shadow-xl">
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
          <span className="w-3 h-0.5 bg-emerald-400/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="w-3 h-0.5 bg-cyan-400/60" />
          <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400" />
        </div>
        <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider">
          NODE WORKFLOW
        </span>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-2 rounded-xl bg-zinc-950/85 border border-purple-500/40 backdrop-blur-md flex items-center gap-2.5 shadow-xl">
      <div className="relative w-6 h-5">
        <div className="absolute inset-0 rounded border border-purple-400/60 bg-purple-500/15 translate-x-1 -translate-y-0.5" />
        <div className="absolute inset-0 rounded border border-cyan-400/70 bg-zinc-900/90" />
      </div>
      <span className="text-[10px] font-mono font-bold text-purple-300 uppercase tracking-wider">
        INTERFACE PANEL
      </span>
    </div>
  );
};
