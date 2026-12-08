import React, { useState } from 'react';
import type { Profile } from '../../../types';
import { dataService } from '../../../services/dataService';
import { Save, CheckCircle2, User } from 'lucide-react';

interface ProfileEditorProps {
  profile: Profile;
}

export const ProfileEditor: React.FC<ProfileEditorProps> = ({ profile }) => {
  const [formData, setFormData] = useState<Profile>({ ...profile });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dataService.updateProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <User className="text-indigo-400" size={22} /> Profile & Hero CMS Editor
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Update your public name, location, hero headlines, bio story, and profile image.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
        >
          <Save size={16} /> Save Changes
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 size={18} /> Profile updated successfully! The public website has been updated live.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 glass-card p-6 rounded-3xl border border-white/10">
          <h3 className="text-sm font-bold text-white uppercase font-mono">BASIC INFORMATION</h3>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">FULL NAME *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">LOCATION *</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">POSITIONING / ROLE *</label>
            <input
              type="text"
              required
              value={formData.positioning}
              onChange={(e) => setFormData({ ...formData, positioning: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">AVAILABILITY BADGE TEXT</label>
            <input
              type="text"
              value={formData.availability}
              onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">PROFILE PHOTO URL</label>
            <input
              type="url"
              value={formData.profileImage}
              onChange={(e) => setFormData({ ...formData, profileImage: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-4 glass-card p-6 rounded-3xl border border-white/10">
          <h3 className="text-sm font-bold text-white uppercase font-mono">HERO CONTENT & STATS</h3>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">HERO MAIN HEADLINE *</label>
            <input
              type="text"
              required
              value={formData.heroTitle}
              onChange={(e) => setFormData({ ...formData, heroTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500 font-bold"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">HERO SUBTITLE / SHORT BIO</label>
            <textarea
              rows={3}
              value={formData.heroSub}
              onChange={(e) => setFormData({ ...formData, heroSub: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">YEARS EXP.</label>
              <input
                type="text"
                value={formData.yearsExperience}
                onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                className="w-full px-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">PROJECTS COMPLETED</label>
              <input
                type="text"
                value={formData.projectsCompleted}
                onChange={(e) => setFormData({ ...formData, projectsCompleted: e.target.value })}
                className="w-full px-3 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* About Story Rich Content */}
      <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase font-mono">ABOUT SECTION DETAILED STORY</h3>

        <div>
          <label className="text-xs font-mono text-gray-400 block mb-1">ABOUT INTRO STATEMENT</label>
          <input
            type="text"
            value={formData.aboutIntro}
            onChange={(e) => setFormData({ ...formData, aboutIntro: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl glass-card text-xs text-white border border-white/10 font-medium"
          />
        </div>

        <div>
          <label className="text-xs font-mono text-gray-400 block mb-1">FULL STORY & BACKGROUND (Supports Paragraphs)</label>
          <textarea
            rows={6}
            value={formData.aboutStory}
            onChange={(e) => setFormData({ ...formData, aboutStory: e.target.value })}
            className="w-full px-4 py-3 rounded-xl glass-card text-xs text-white border border-white/10 focus:border-indigo-500 leading-relaxed"
          />
        </div>
      </div>
    </form>
  );
};
