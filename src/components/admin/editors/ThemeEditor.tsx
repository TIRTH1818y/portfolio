import React, { useState } from 'react';
import type { ThemeSettings } from '../../../types';
import { useTheme } from '../../../context/ThemeContext';
import { initialPortfolioData } from '../../../data/initialData';
import { Palette, CheckCircle2, Sun, Moon, RotateCcw } from 'lucide-react';

interface ThemeEditorProps {
  theme: ThemeSettings;
}

function rgbStringToHex(rgbOrHex: string, fallback = '#8065ff'): string {
  if (!rgbOrHex) return fallback;
  const trimmed = rgbOrHex.trim();
  if (trimmed.startsWith('#') && (trimmed.length === 7 || trimmed.length === 4)) {
    return trimmed;
  }
  const parts = trimmed.split(',').map((n) => parseInt(n.trim(), 10));
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const toHex = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
    return `#${toHex(parts[0])}${toHex(parts[1])}${toHex(parts[2])}`;
  }
  return fallback;
}

function hexToRgbString(hex: string): string {
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean.split('').map((c) => c + c).join('');
  }
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return '128, 101, 255';
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export const ThemeEditor: React.FC<ThemeEditorProps> = ({ theme }) => {
  const { updateTheme, isDarkMode, toggleDarkMode } = useTheme();
  const [formData, setFormData] = useState<ThemeSettings>({ ...theme });
  const [saved, setSaved] = useState(false);

  const presets = [
    {
      name: 'Obsidian Purple (Default)',
      primary: '128, 101, 255',
      secondary: '22, 139, 255',
      accent: '24, 215, 229',
      bg: '8, 8, 10',
      card: '21, 21, 26',
      text: '245, 245, 247',
      muted: '153, 153, 165',
      border: '255, 255, 255',
    },
    {
      name: 'Midnight Ocean',
      primary: '56, 189, 248',
      secondary: '59, 130, 246',
      accent: '45, 212, 191',
      bg: '6, 11, 20',
      card: '14, 22, 38',
      text: '241, 245, 249',
      muted: '148, 163, 184',
      border: '148, 163, 184',
    },
    {
      name: 'Emerald Matrix',
      primary: '16, 185, 129',
      secondary: '6, 182, 212',
      accent: '52, 211, 153',
      bg: '5, 12, 10',
      card: '12, 24, 20',
      text: '236, 253, 245',
      muted: '148, 184, 168',
      border: '16, 185, 129',
    },
    {
      name: 'Royal Violet',
      primary: '168, 85, 247',
      secondary: '236, 72, 153',
      accent: '244, 114, 182',
      bg: '12, 7, 18',
      card: '24, 15, 34',
      text: '250, 245, 255',
      muted: '192, 172, 212',
      border: '216, 180, 254',
    },
    {
      name: 'Crimson Carbon',
      primary: '244, 63, 94',
      secondary: '249, 115, 22',
      accent: '251, 191, 36',
      bg: '14, 8, 10',
      card: '26, 16, 19',
      text: '255, 241, 242',
      muted: '185, 155, 162',
      border: '244, 63, 94',
    },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTheme(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateColorField = (key: keyof ThemeSettings, hexOrRgb: string) => {
    const value = hexOrRgb.startsWith('#') ? hexToRgbString(hexOrRgb) : hexOrRgb;
    const next = { ...formData, [key]: value };
    setFormData(next);
    updateTheme({ [key]: value });
  };

  const applyPreset = (preset: (typeof presets)[0]) => {
    const updated: ThemeSettings = {
      ...formData,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent,
      backgroundColor: preset.bg,
      cardBackground: preset.card,
      textColor: preset.text,
      mutedTextColor: preset.muted,
      borderColor: preset.border,
    };
    setFormData(updated);
    updateTheme(updated);
  };

  const handleReset = () => {
    const def = { ...initialPortfolioData.themeSettings };
    setFormData(def);
    updateTheme(def);
  };

  const colorFields: { key: keyof ThemeSettings; label: string; hint: string; fallbackHex: string }[] = [
    { key: 'backgroundColor', label: 'Page Background Color', hint: 'Main portfolio & 3D canvas backdrop', fallbackHex: '#08080a' },
    { key: 'cardBackground', label: 'Surface / Card Background', hint: 'Glass cards, panels & modals', fallbackHex: '#15151a' },
    { key: 'primaryColor', label: 'Primary Accent Color', hint: 'Buttons, highlights & 3D primary glow', fallbackHex: '#8065ff' },
    { key: 'secondaryColor', label: 'Secondary Accent Color', hint: 'Supporting gradients & 3D accents', fallbackHex: '#168bff' },
    { key: 'accentColor', label: 'Highlight / Cyan Accent', hint: 'Labels, 3D particles & active states', fallbackHex: '#18d7e5' },
    { key: 'textColor', label: 'Primary Text Color', hint: 'Headings & main body text', fallbackHex: '#f5f5f7' },
    { key: 'mutedTextColor', label: 'Secondary / Muted Text', hint: 'Subtitles, metadata & captions', fallbackHex: '#9999a5' },
    { key: 'borderColor', label: 'Border Tint Color', hint: 'Card & divider borders', fallbackHex: '#ffffff' },
  ];

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Palette className="text-purple-400" size={22} /> Theme & Background Customizer
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Edit background, surface, accent, text, and border colors in real time across the entire portfolio and 3D scenes.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl glass-card text-gray-300 hover:text-white font-bold text-xs flex items-center gap-1.5 border border-white/10"
          >
            <RotateCcw size={14} /> Reset Default
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
          >
            Save Theme Settings
          </button>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 size={18} /> Theme & background settings saved live!
        </div>
      )}

      {/* Preset Palettes */}
      <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-3">
        <span className="text-xs font-mono text-gray-400 block uppercase">QUICK THEME PRESETS:</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {presets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPreset(p)}
              className="p-3 rounded-2xl glass-card text-left border border-white/10 hover:border-purple-500/50 transition-all space-y-2"
            >
              <div className="text-xs font-bold text-white truncate">{p.name}</div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: `rgb(${p.bg})` }} />
                <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: `rgb(${p.primary})` }} />
                <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: `rgb(${p.accent})` }} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full Color Pickers Grid */}
      <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 className="text-xs font-mono font-bold text-white uppercase">
          CUSTOM BACKGROUND & THEME COLORS (LIVE PICKER)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {colorFields.map((field) => {
            const rawVal = String(formData[field.key] || '');
            const hexVal = rgbStringToHex(rawVal, field.fallbackHex);
            return (
              <div
                key={field.key}
                className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-bold text-white">{field.label}</label>
                  <input
                    type="color"
                    value={hexVal}
                    onChange={(e) => updateColorField(field.key, e.target.value)}
                    aria-label={field.label}
                    className="w-8 h-8 rounded-lg bg-transparent border border-white/20 cursor-pointer shrink-0"
                  />
                </div>
                <p className="text-[10px] text-gray-400">{field.hint}</p>
                <input
                  type="text"
                  value={rawVal}
                  onChange={(e) => updateColorField(field.key, e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-950/70 border border-white/10 text-[11px] font-mono text-gray-200"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Shape & Mode Settings */}
      <div className="glass-card p-6 rounded-3xl border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <label className="text-xs font-mono text-gray-400 block mb-1.5">BORDER RADIUS STYLE</label>
          <select
            value={formData.borderRadius}
            onChange={(e) => {
              const val = e.target.value;
              setFormData({ ...formData, borderRadius: val });
              updateTheme({ borderRadius: val });
            }}
            className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white bg-zinc-900 border border-white/10"
          >
            <option value="none">Sharp Corners (0px)</option>
            <option value="sm">Subtle Rounded (6px)</option>
            <option value="md">Modern Rounded (12px)</option>
            <option value="lg">Soft Editorial Rounded (20px)</option>
            <option value="full">Pill / Ultra Rounded (999px)</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-gray-300 block">LIVE DARK / LIGHT MODE</span>
            <span className="text-[11px] text-gray-500">Toggle light or dark surface contrast</span>
          </div>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="px-4 py-2.5 rounded-xl glass-card text-xs font-bold text-white border border-white/15 flex items-center gap-2 shrink-0"
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            {isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
          </button>
        </div>
      </div>
    </form>
  );
};
