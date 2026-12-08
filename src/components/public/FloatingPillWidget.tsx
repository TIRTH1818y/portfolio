import React from 'react';
import { Shield, Download } from 'lucide-react';

interface FloatingPillWidgetProps {
  onOpenAdmin: () => void;
  onOpenResume: () => void;
}

export const FloatingPillWidget: React.FC<FloatingPillWidgetProps> = ({ onOpenAdmin, onOpenResume }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      <button
        onClick={onOpenResume}
        className="glass-card px-4 py-2.5 rounded-full text-xs font-semibold text-white border border-white/20 hover:bg-white/15 shadow-2xl flex items-center gap-2 transition-all hover:scale-105"
      >
        <Download size={14} className="text-cyan-400" /> Resume PDF
      </button>

      <button
        onClick={onOpenAdmin}
        className="glass-card p-3 rounded-full text-indigo-400 hover:text-white border border-indigo-500/40 hover:bg-indigo-500/20 shadow-2xl transition-all hover:scale-110"
        title="Admin CMS Portal"
      >
        <Shield size={18} />
      </button>
    </div>
  );
};
