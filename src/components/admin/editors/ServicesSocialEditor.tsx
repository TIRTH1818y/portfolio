import React, { useState } from 'react';
import type { PortfolioData, Service, SocialLink } from '../../../types';
import { dataService } from '../../../services/dataService';
import { DynamicIcon } from '../../common/DynamicIcon';
import { Layers, Share2, Plus, Trash2, Edit2 } from 'lucide-react';

interface ServicesSocialEditorProps {
  data: PortfolioData;
}

export const ServicesSocialEditor: React.FC<ServicesSocialEditorProps> = ({ data }) => {
  const services = data.services || [];
  const socialLinks = data.socialLinks || [];

  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [editingSocial, setEditingSocial] = useState<Partial<SocialLink> | null>(null);

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title) return;
    dataService.saveService(editingService as Service);
    setEditingService(null);
  };

  const handleSaveSocial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSocial || !editingSocial.platform || !editingSocial.url) return;
    dataService.saveSocialLink(editingSocial as SocialLink);
    setEditingSocial(null);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* SERVICES CMS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h2 className="text-lg font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Layers className="text-indigo-400" size={20} /> Services Offered CMS
          </h2>
          <button
            onClick={() =>
              setEditingService({
                id: 'srv-' + Date.now(),
                title: 'New Service Offering',
                description: 'Detailed service description for prospective clients.',
                icon: 'Code',
                ctaText: 'Get Started',
                displayOrder: services.length + 1,
                enabled: true,
              })
            }
            className="px-4 py-2 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Service
          </button>
        </div>

        {editingService && (
          <form onSubmit={handleSaveService} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 space-y-3">
            <input
              type="text"
              required
              placeholder="Service Title *"
              value={editingService.title || ''}
              onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
            />
            <input
              type="text"
              placeholder="Lucide Icon Name (e.g. Smartphone, Sparkles, Workflow, Server)"
              value={editingService.icon || ''}
              onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <textarea
              rows={3}
              placeholder="Description story..."
              value={editingService.description || ''}
              onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingService(null)} className="px-4 py-2 rounded-xl glass-card text-xs">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">Save Service</button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {services.map((srv) => (
            <div key={srv.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <DynamicIcon name={srv.icon} size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{srv.title}</div>
                  <div className="text-[11px] text-gray-400 line-clamp-1">{srv.description}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button onClick={() => setEditingService(srv)} className="p-1.5 rounded-lg glass-card text-indigo-400"><Edit2 size={14} /></button>
                <button onClick={() => dataService.deleteService(srv.id)} className="p-1.5 rounded-lg glass-card text-rose-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SOCIAL LINKS CMS */}
      <div className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h2 className="text-lg font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Share2 className="text-cyan-400" size={20} /> Social Profiles & Links CMS
          </h2>
          <button
            onClick={() =>
              setEditingSocial({
                id: 'soc-' + Date.now(),
                platform: 'GitHub',
                url: 'https://github.com',
                icon: 'Github',
                enabled: true,
                displayOrder: socialLinks.length + 1,
              })
            }
            className="px-4 py-2 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Social Link
          </button>
        </div>

        {editingSocial && (
          <form onSubmit={handleSaveSocial} className="glass-panel p-6 rounded-3xl border border-cyan-500/40 space-y-3">
            <input
              type="text"
              required
              placeholder="Platform Name (e.g. GitHub, LinkedIn, WhatsApp) *"
              value={editingSocial.platform || ''}
              onChange={(e) => setEditingSocial({ ...editingSocial, platform: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
            />
            <input
              type="url"
              required
              placeholder="Target URL *"
              value={editingSocial.url || ''}
              onChange={(e) => setEditingSocial({ ...editingSocial, url: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <input
              type="text"
              placeholder="Lucide Icon (e.g. Github, Linkedin, Mail, MessageCircle, Instagram)"
              value={editingSocial.icon || ''}
              onChange={(e) => setEditingSocial({ ...editingSocial, icon: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingSocial(null)} className="px-4 py-2 rounded-xl glass-card text-xs">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">Save Link</button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {socialLinks.map((soc) => (
            <div key={soc.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                  <DynamicIcon name={soc.icon} size={16} />
                </div>
                <div className="truncate">
                  <div className="text-xs font-bold text-white">{soc.platform}</div>
                  <div className="text-[10px] text-gray-400 font-mono truncate">{soc.url}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button onClick={() => setEditingSocial(soc)} className="p-1.5 rounded-lg glass-card text-indigo-400"><Edit2 size={14} /></button>
                <button onClick={() => dataService.deleteSocialLink(soc.id)} className="p-1.5 rounded-lg glass-card text-rose-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
