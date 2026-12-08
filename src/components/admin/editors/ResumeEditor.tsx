import React, { useState } from 'react';
import type { Resume } from '../../../types';
import { dataService } from '../../../services/dataService';
import { uploadPortfolioMedia } from '../../../services/storageService';
import { FileText, Save, CheckCircle2, ExternalLink, Upload } from 'lucide-react';

interface ResumeEditorProps {
  resume: Resume;
}

export const ResumeEditor: React.FC<ResumeEditorProps> = ({ resume }) => {
  const [url, setUrl] = useState(resume.url);
  const [fileName, setFileName] = useState(resume.fileName);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url: uploadedUrl } = await uploadPortfolioMedia(file, 'resumes', 5);
      setUrl(uploadedUrl);
      setFileName(file.name);
      dataService.updateResume({ url: uploadedUrl, fileName: file.name });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'PDF upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dataService.updateResume({ url, fileName });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <FileText className="text-cyan-400" size={22} /> Resume PDF Management CMS
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Upload or replace your active curriculum vitae PDF link. The [Download Resume] button on the portfolio updates automatically!
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
        >
          <Save size={16} /> Update Resume Link
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 size={18} /> Resume link updated successfully!
        </div>
      )}

      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
        <div>
          <label className="text-xs font-mono text-gray-400 block mb-1">RESUME FILE NAME</label>
          <input
            type="text"
            required
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            placeholder="Sonigara_Tirth_Developer_Resume.pdf"
            className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-mono"
          />
        </div>

        <div>
          <label className="text-xs font-mono text-gray-400 block mb-1">DIRECT PDF URL (Google Drive / Firebase Storage / CDN)</label>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/my-resume.pdf"
              className="flex-1 px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <label className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer flex items-center gap-1.5 border border-white/15 shrink-0">
              <Upload size={14} /> {uploading ? 'Uploading...' : 'Upload PDF'}
              <input type="file" accept="application/pdf" onChange={handlePdfUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-gray-400 font-mono">
            LAST UPDATED: <span className="text-white">{new Date(resume.updatedAt).toLocaleDateString()}</span>
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl glass-card text-xs text-white hover:bg-white/10 flex items-center gap-2 border border-white/15"
          >
            <ExternalLink size={14} /> Test PDF Link
          </a>
        </div>
      </div>
    </form>
  );
};
