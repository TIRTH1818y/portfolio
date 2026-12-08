import React, { useState } from 'react';
import type { SeoSettings, SiteSettings } from '../../../types';
import { dataService } from '../../../services/dataService';
import { Globe, Save, CheckCircle2, Download, Upload, RefreshCw } from 'lucide-react';

interface SeoSettingsEditorProps {
  seo: SeoSettings;
  site: SiteSettings;
}

export const SeoSettingsEditor: React.FC<SeoSettingsEditorProps> = ({ seo, site }) => {
  const [seoData, setSeoData] = useState<SeoSettings>({ ...seo });
  const [siteData, setSiteData] = useState<SiteSettings>({ ...site });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dataService.updateSeoSettings(seoData);
    dataService.updateSiteSettings(siteData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleExportBackup = () => {
    const fullData = dataService.getData();
    const jsonStr = JSON.stringify(fullData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `portfoliyo_cms_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target?.result as string);
        dataService.importData(parsed);
        alert('Backup data imported successfully!');
        window.location.reload();
      } catch (err) {
        alert('Failed to parse JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all portfolio data to default initial values?')) {
      dataService.resetToDefaultData();
      alert('Portfolio reset to initial seed data!');
      window.location.reload();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Globe className="text-emerald-400" size={22} /> SEO & Site Configuration CMS
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Configure meta descriptions, OpenGraph share metadata, Google Analytics ID, and database backup JSON files.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
        >
          <Save size={16} /> Save SEO Settings
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 size={18} /> SEO settings saved!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
          <h3 className="text-xs font-mono font-bold text-white uppercase">METADATA & SEARCH ENGINES</h3>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">WEBSITE TITLE *</label>
            <input
              type="text"
              required
              value={seoData.websiteTitle}
              onChange={(e) => setSeoData({ ...seoData, websiteTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">META DESCRIPTION *</label>
            <textarea
              rows={3}
              required
              value={seoData.metaDescription}
              onChange={(e) => setSeoData({ ...seoData, metaDescription: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 leading-relaxed"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">KEYWORDS (Comma separated)</label>
            <input
              type="text"
              value={seoData.keywords}
              onChange={(e) => setSeoData({ ...seoData, keywords: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
            />
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
          <h3 className="text-xs font-mono font-bold text-white uppercase">ANALYTICS & SITE DEFAULTS</h3>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">GOOGLE ANALYTICS ID (e.g. G-XXXXXXXXXX)</label>
            <input
              type="text"
              value={siteData.googleAnalyticsId || ''}
              onChange={(e) => setSiteData({ ...siteData, googleAnalyticsId: e.target.value })}
              placeholder="G-XXXXXXXXXX"
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white font-mono border border-white/10"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">CONTACT EMAIL DEPOSIT</label>
            <input
              type="email"
              value={siteData.contactEmail}
              onChange={(e) => setSiteData({ ...siteData, contactEmail: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">CONTACT PHONE</label>
            <input
              type="text"
              value={siteData.contactPhone}
              onChange={(e) => setSiteData({ ...siteData, contactPhone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Backup & Data Reset Section */}
      <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 className="text-xs font-mono font-bold text-white uppercase">DATA BACKUP, EXPORT & RESTORE</h3>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleExportBackup}
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-2 border border-white/15"
          >
            <Download size={16} /> Export JSON Data Backup
          </button>

          <label className="px-5 py-2.5 rounded-xl glass-card text-xs font-semibold text-white cursor-pointer hover:bg-white/10 flex items-center gap-2 border border-white/15">
            <Upload size={16} /> Import JSON Backup
            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
          </label>

          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 font-semibold text-xs flex items-center gap-2 border border-rose-500/30"
          >
            <RefreshCw size={16} /> Reset to Initial Data
          </button>
        </div>
      </div>
    </form>
  );
};
