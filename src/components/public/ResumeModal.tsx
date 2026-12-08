import React, { useEffect } from 'react';
import type { Resume } from '../../types';
import { X, Download, FileText, ExternalLink, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResumeModalProps {
  resume: Resume;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ resume, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleDownload = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore confetti failures
    }

    const a = document.createElement('a');
    a.href = resume.url;
    a.download = resume.fileName || 'Sonigara_Tirth_Resume.pdf';
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl glass-panel border border-white/15 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full glass-card text-gray-300 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              DEVELOPER RESUME
            </h2>
            <span className="text-xs font-mono text-gray-400">
              Active PDF: {resume.fileName}
            </span>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <CheckCircle size={32} />
          </div>
          <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
            Click below to download the latest verified curriculum vitae for Sonigara Tirth featuring Flutter app projects, AI systems, and automation stack details.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleDownload}
              className="px-6 py-3 rounded-2xl bg-gradient-accent text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 transition-all flex items-center gap-2"
            >
              <Download size={16} /> Download Resume PDF
            </button>

            <a
              href={resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl glass-card text-white font-semibold text-xs sm:text-sm border border-white/15 hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <ExternalLink size={16} /> Open PDF Link
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
