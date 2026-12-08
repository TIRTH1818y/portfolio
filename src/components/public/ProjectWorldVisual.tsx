import React, { useState } from 'react';
import { Wallet, Film, Gamepad2, Workflow, Car, BarChart3, Layers } from 'lucide-react';

interface ProjectWorldVisualProps {
  visualType?: string;
  category: string;
}

export const ProjectWorldVisual: React.FC<ProjectWorldVisualProps> = ({
  visualType,
  category,
}) => {
  const [activeRole, setActiveRole] = useState(0);
  const type = (visualType || category || 'web').toLowerCase();

  if (type === 'expense') {
    return (
      <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-emerald-500/25 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
          <span className="flex items-center gap-1.5 font-bold">
            <Wallet size={12} /> SQLITE OFFLINE LEDGER
          </span>
          <span>3-LAYER KOTLIN</span>
        </div>
        <div className="flex items-end gap-1.5 h-8">
          {[42, 75, 55, 90, 65, 82, 50].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/40 to-cyan-400/80 transition-all duration-500 group-hover:opacity-100 opacity-80"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex gap-1.5 text-[9px] font-mono text-gray-400">
          {['Food', 'Travel', 'Shopping', 'Bills'].map((c) => (
            <span key={c} className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
              {c}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'openvideoai' || type === 'ai') {
    return (
      <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-indigo-500/30 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-indigo-300">
          <span className="flex items-center gap-1.5 font-bold">
            <Film size={12} /> NLE TIMELINE // vidcut_engine
          </span>
          <span className="text-cyan-400">C++20 + FFmpeg</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex gap-1">
            <div className="h-2.5 w-1/2 rounded bg-indigo-500/60" />
            <div className="h-2.5 w-1/3 rounded bg-cyan-500/50" />
          </div>
          <div className="flex gap-1">
            <div className="h-2 w-2/3 rounded bg-emerald-500/45" />
            <div className="h-2 w-1/4 rounded bg-amber-400/45" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'apexdrive') {
    return (
      <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-cyan-500/30 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400">
          <span className="flex items-center gap-1.5 font-bold">
            <Gamepad2 size={12} /> XINPUT / ViGEmBus COCKPIT
          </span>
          <span className="text-emerald-400">WebSocket v1.0</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
          <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300">
            Wi-Fi / USB
          </div>
          <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300">
            Xbox 360
          </div>
          <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300">
            Racing HUD
          </div>
        </div>
      </div>
    );
  }

  if (type === 'telegram' || type === 'automation') {
    return (
      <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-cyan-500/25 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300">
          <span className="flex items-center gap-1.5 font-bold">
            <Workflow size={12} /> AUTONOMOUS PIPELINE
          </span>
          <span>n8n + Gemini</span>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-gray-300 gap-1">
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10">Telegram</span>
          <span className="text-cyan-400">→</span>
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10">Audio</span>
          <span className="text-indigo-400">→</span>
          <span className="px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
            AI Summary
          </span>
        </div>
      </div>
    );
  }

  if (type === 'marketplace' || type === 'mobile') {
    const roles = ['Owner', 'Garage Head', 'Retailer', 'Delivery Boy'];
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="p-3.5 rounded-2xl bg-zinc-950/80 border border-amber-500/25 space-y-2"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-amber-400">
          <span className="flex items-center gap-1.5 font-bold">
            <Car size={12} /> ROLE WORKFLOWS
          </span>
          <span>4 ROLES</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {roles.map((r, idx) => (
            <button
              key={r}
              type="button"
              onClick={() => setActiveRole(idx)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all ${
                activeRole === idx
                  ? 'bg-amber-400 text-black font-bold'
                  : 'bg-white/5 text-gray-400 border border-white/10'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'kuber') {
    return (
      <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-emerald-500/25 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
          <span className="flex items-center gap-1.5 font-bold">
            <BarChart3 size={12} /> KUBER BUSINESS ENGINE
          </span>
          <span>Laravel API</span>
        </div>
        <div className="flex gap-2 text-[10px] font-mono text-gray-300">
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10">Inventory</span>
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10">PDF Invoice</span>
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10">Excel Export</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-purple-500/25 flex items-center justify-between text-[10px] font-mono text-purple-300">
      <span className="flex items-center gap-1.5 font-bold">
        <Layers size={12} /> INTERACTIVE ARCHITECTURE
      </span>
      <span className="text-gray-400 uppercase">{category}</span>
    </div>
  );
};
