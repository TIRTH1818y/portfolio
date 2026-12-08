import React, { useState, useRef, useEffect } from 'react';
import type { PortfolioData } from '../../types';
import { Terminal, CornerDownLeft } from 'lucide-react';

interface InteractiveTerminalProps {
  data: PortfolioData;
}

interface CommandHistory {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ data }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      id: 'init-1',
      command: 'sys.init',
      output: (
        <div className="text-gray-400 space-y-1">
          <div>SONIGARA TIRTH PORTFOLIO CLI ENGINE v2.6.0</div>
          <div>Type <span className="text-emerald-400 font-bold">'help'</span> to view available system commands.</div>
        </div>
      ),
    },
  ]);

  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (history.length > 1 && outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let response: React.ReactNode;

    switch (cmd) {
      case 'help':
        response = (
          <div className="space-y-1 text-xs text-gray-300">
            <div className="text-indigo-400 font-bold mb-1">AVAILABLE COMMANDS:</div>
            <div><span className="text-emerald-400 font-mono w-24 inline-block">about</span> :: Displays developer background & bio</div>
            <div><span className="text-emerald-400 font-mono w-24 inline-block">projects</span> :: Lists featured portfolio projects</div>
            <div><span className="text-emerald-400 font-mono w-24 inline-block">skills</span> :: Displays core technology stack</div>
            <div><span className="text-emerald-400 font-mono w-24 inline-block">contact</span> :: Shows contact email & location</div>
            <div><span className="text-emerald-400 font-mono w-24 inline-block">whoami</span> :: Shows current session role</div>
            <div><span className="text-emerald-400 font-mono w-24 inline-block">clear</span> :: Clears terminal output screen</div>
          </div>
        );
        break;

      case 'about':
        response = (
          <div className="text-xs text-gray-300 space-y-1">
            <div className="text-white font-bold">{data.profile.name.toUpperCase()}</div>
            <div className="text-indigo-400 font-mono">{data.profile.positioning}</div>
            <p className="mt-1 leading-relaxed text-gray-400">{data.profile.aboutIntro}</p>
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-2 text-xs">
            <div className="text-indigo-400 font-bold">SELECTED CMS PROJECTS ({data.projects.length}):</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.projects.slice(0, 6).map((p, idx) => (
                <div key={p.id} className="p-2 rounded bg-white/5 border border-white/5">
                  <div className="font-bold text-white">0{idx + 1}. {p.title}</div>
                  <div className="text-[10px] text-gray-400 font-mono">{p.category} • {p.projectType}</div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-1.5 text-xs">
            <div className="text-indigo-400 font-bold">CMS SKILLSET:</div>
            <div className="flex flex-wrap gap-1.5">
              {data.skills.filter(s => s.enabled).map((s) => (
                <span key={s.id} className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[11px]">
                  {s.name} ({s.level}%)
                </span>
              ))}
            </div>
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="text-xs space-y-1 font-mono text-gray-300">
            <div>EMAIL: <span className="text-white font-bold">{data.siteSettings.contactEmail}</span></div>
            <div>LOCATION: <span className="text-white font-bold">{data.profile.location}</span></div>
            <div>STATUS: <span className="text-emerald-400 font-bold">{data.profile.availability}</span></div>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="text-xs font-mono text-emerald-400">
            &gt; GUEST VISITOR :: CONNECTED TO RAJKOT NODE [ENCRYPTED SECURE SESSION]
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        response = (
          <div className="text-xs text-rose-400 font-mono">
            Command not recognized: '{cmd}'. Type <span className="underline cursor-pointer" onClick={() => setInputVal('help')}>'help'</span> for command list.
          </div>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: 'cmd-' + Date.now(),
        command: inputVal,
        output: response,
      },
    ]);
    setInputVal('');
  };

  return (
    <div className="glass-card rounded-3xl border border-white/10 overflow-hidden font-mono bg-zinc-950/90 shadow-2xl">
      {/* Terminal Bar Header */}
      <div className="px-4 py-3 bg-zinc-900/90 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="text-xs font-bold text-gray-400 ml-2 flex items-center gap-1.5">
            <Terminal size={14} className="text-indigo-400" /> TIRTH_SHELL // INTERACTIVE CLI
          </span>
        </div>

        <div className="text-[10px] text-gray-500 font-mono hidden sm:block">
          STATUS: ONLINE
        </div>
      </div>

      {/* Output Console Box */}
      <div ref={outputRef} className="p-4 sm:p-6 max-h-[300px] overflow-y-auto space-y-4 text-xs">
        {history.map((item) => (
          <div key={item.id} className="space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-400 font-semibold">
              <span>visitor@tirth-portfolio:~$</span>
              <span className="text-white font-mono">{item.command}</span>
            </div>
            <div className="pl-4 border-l-2 border-white/10 py-1">{item.output}</div>
          </div>
        ))}
      </div>

      {/* Input Prompt Form */}
      <form onSubmit={handleCommandSubmit} className="p-3 bg-zinc-900/50 border-t border-white/10 flex items-center gap-2">
        <span className="text-emerald-400 text-xs font-bold pl-2">❯</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type 'help', 'projects', 'about', or 'contact'..."
          className="flex-1 bg-transparent text-xs text-white placeholder-gray-500 focus:outline-none font-mono"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all flex items-center justify-center"
        >
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
};
