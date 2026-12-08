import React, { useState } from 'react';
import type { ThreeSettings } from '../../../types';
import { dataService } from '../../../services/dataService';
import { Box, Sparkles, Sliders, CheckCircle } from 'lucide-react';

interface ThreeSettingsEditorProps {
  settings: ThreeSettings;
}

export const ThreeSettingsEditor: React.FC<ThreeSettingsEditorProps> = ({ settings }) => {
  const [formData, setFormData] = useState<ThreeSettings>({
    enable3D: settings?.enable3D ?? true,
    enableParticles: settings?.enableParticles ?? true,
    particleDensity: settings?.particleDensity ?? 800,
    particleSpeed: settings?.particleSpeed ?? 1.0,
    mouseInteraction: settings?.mouseInteraction ?? true,
    scrollInteraction: settings?.scrollInteraction ?? true,
    postProcessing: settings?.postProcessing ?? true,
    bloom: settings?.bloom ?? false,
    noise: settings?.noise ?? false,
    chromaticAberration: settings?.chromaticAberration ?? false,
    animationIntensity: settings?.animationIntensity ?? 1.0,
    mobile3D: settings?.mobile3D ?? true,
    desktopQuality: settings?.desktopQuality ?? 'high',
    reducedMotionFallback: settings?.reducedMotionFallback ?? true,
    enableFloatingLogos: settings?.enableFloatingLogos ?? true,
    floatingSpeed: settings?.floatingSpeed ?? 1.0,
    glowIntensity: settings?.glowIntensity ?? 0.7,
    connectionLines: settings?.connectionLines ?? true,
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (key: keyof ThreeSettings, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dataService.updateThreeSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-300">
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs mb-1">
            <Box size={14} /> THREE.JS & WEBGL CONTROLS
          </div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight">
            3D & GRAPHICS SETTINGS
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Customize particle density, animations, performance quality, and WebGL effects.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-gradient-accent text-white font-bold text-xs shadow-lg hover:scale-105 transition-all flex items-center gap-2 shrink-0"
        >
          {savedSuccess ? <CheckCircle size={16} /> : <Sliders size={16} />}
          {savedSuccess ? 'Saved Live!' : 'Save 3D Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Toggles */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-5">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <Sparkles size={16} className="text-indigo-400" /> Core Environment Toggles
          </h3>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Floating 3D Tech Logos</span>
                <span className="text-[11px] text-gray-400">Render brand logos in Hero & Constellation</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableFloatingLogos ?? true}
                onChange={(e) => handleChange('enableFloatingLogos', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Constellation Connection Lines</span>
                <span className="text-[11px] text-gray-400">Draw dynamic network links between tech nodes</span>
              </div>
              <input
                type="checkbox"
                checked={formData.connectionLines ?? true}
                onChange={(e) => handleChange('connectionLines', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable 3D WebGL Environment</span>
                <span className="text-[11px] text-gray-400">Master toggle for Three.js canvas layer</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enable3D}
                onChange={(e) => handleChange('enable3D', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Floating 3D Tech Logos</span>
                <span className="text-[11px] text-gray-400">Render brand logos in Hero & Constellation</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableFloatingLogos ?? true}
                onChange={(e) => handleChange('enableFloatingLogos', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Constellation Connection Lines</span>
                <span className="text-[11px] text-gray-400">Draw dynamic network links between tech nodes</span>
              </div>
              <input
                type="checkbox"
                checked={formData.connectionLines ?? true}
                onChange={(e) => handleChange('connectionLines', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Particle System</span>
                <span className="text-[11px] text-gray-400">Render interactive background dust & star particles</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableParticles}
                onChange={(e) => handleChange('enableParticles', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Floating 3D Tech Logos</span>
                <span className="text-[11px] text-gray-400">Render brand logos in Hero & Constellation</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableFloatingLogos ?? true}
                onChange={(e) => handleChange('enableFloatingLogos', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Constellation Connection Lines</span>
                <span className="text-[11px] text-gray-400">Draw dynamic network links between tech nodes</span>
              </div>
              <input
                type="checkbox"
                checked={formData.connectionLines ?? true}
                onChange={(e) => handleChange('connectionLines', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Mouse Interaction</span>
                <span className="text-[11px] text-gray-400">Rotate 3D objects and shift particles on mouse move</span>
              </div>
              <input
                type="checkbox"
                checked={formData.mouseInteraction}
                onChange={(e) => handleChange('mouseInteraction', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Floating 3D Tech Logos</span>
                <span className="text-[11px] text-gray-400">Render brand logos in Hero & Constellation</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableFloatingLogos ?? true}
                onChange={(e) => handleChange('enableFloatingLogos', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Constellation Connection Lines</span>
                <span className="text-[11px] text-gray-400">Draw dynamic network links between tech nodes</span>
              </div>
              <input
                type="checkbox"
                checked={formData.connectionLines ?? true}
                onChange={(e) => handleChange('connectionLines', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Scroll Parallax Camera</span>
                <span className="text-[11px] text-gray-400">Move camera and 3D objects as user scrolls</span>
              </div>
              <input
                type="checkbox"
                checked={formData.scrollInteraction}
                onChange={(e) => handleChange('scrollInteraction', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Floating 3D Tech Logos</span>
                <span className="text-[11px] text-gray-400">Render brand logos in Hero & Constellation</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableFloatingLogos ?? true}
                onChange={(e) => handleChange('enableFloatingLogos', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Constellation Connection Lines</span>
                <span className="text-[11px] text-gray-400">Draw dynamic network links between tech nodes</span>
              </div>
              <input
                type="checkbox"
                checked={formData.connectionLines ?? true}
                onChange={(e) => handleChange('connectionLines', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Mobile 3D Enabled</span>
                <span className="text-[11px] text-gray-400">Render lightweight 3D scenes on mobile devices</span>
              </div>
              <input
                type="checkbox"
                checked={formData.mobile3D}
                onChange={(e) => handleChange('mobile3D', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Density & Performance Controls */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-5">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <Sliders size={16} className="text-cyan-400" /> Performance & Sliders
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-bold text-white">Particle Density ({formData.particleDensity})</span>
                <span className="font-mono text-gray-400">Points count</span>
              </div>
              <input
                type="range"
                min="200"
                max="2500"
                step="100"
                value={formData.particleDensity}
                onChange={(e) => handleChange('particleDensity', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-bold text-white">Particle Motion Speed ({formData.particleSpeed}x)</span>
                <span className="font-mono text-gray-400">Velocity</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="3.0"
                step="0.1"
                value={formData.particleSpeed}
                onChange={(e) => handleChange('particleSpeed', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-bold text-white">Animation Intensity ({formData.animationIntensity}x)</span>
                <span className="font-mono text-gray-400">Overall speed</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={formData.animationIntensity}
                onChange={(e) => handleChange('animationIntensity', Number(e.target.value))}
                className="w-full accent-indigo-500 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-white block mb-1.5">Desktop Quality Profile</label>
              <select
                value={formData.desktopQuality}
                onChange={(e) => handleChange('desktopQuality', e.target.value as any)}
                className="w-full p-3 rounded-2xl glass-card bg-zinc-900 border border-white/10 text-white text-xs font-semibold focus:outline-none focus:border-indigo-500"
              >
                <option value="low">Low (Optimized for entry laptops)</option>
                <option value="medium">Medium (Standard)</option>
                <option value="high">High (Recommended)</option>
                <option value="ultra">Ultra (High FPS gaming GPUs)</option>
              </select>
            </div>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Enable Floating 3D Tech Logos</span>
                <span className="text-[11px] text-gray-400">Render brand logos in Hero & Constellation</span>
              </div>
              <input
                type="checkbox"
                checked={formData.enableFloatingLogos ?? true}
                onChange={(e) => handleChange('enableFloatingLogos', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Constellation Connection Lines</span>
                <span className="text-[11px] text-gray-400">Draw dynamic network links between tech nodes</span>
              </div>
              <input
                type="checkbox"
                checked={formData.connectionLines ?? true}
                onChange={(e) => handleChange('connectionLines', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl glass-card cursor-pointer border border-white/5 hover:border-white/20">
              <div>
                <span className="text-sm font-bold text-white block">Reduced Motion Fallback</span>
                <span className="text-[11px] text-gray-400">Auto disable heavy animations if user prefers reduced motion</span>
              </div>
              <input
                type="checkbox"
                checked={formData.reducedMotionFallback}
                onChange={(e) => handleChange('reducedMotionFallback', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>
    </form>
  );
};
