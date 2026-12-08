import React, { useState } from 'react';
import type { Skill } from '../../../types';
import { dataService } from '../../../services/dataService';
import { uploadPortfolioMedia } from '../../../services/storageService';
import { TechLogo } from '../../common/TechLogo';
import { Plus, Trash2, Edit2, ArrowUp, ArrowDown, Cpu, X, Upload } from 'lucide-react';

interface SkillsEditorProps {
  skills: Skill[];
}

export const SkillsEditor: React.FC<SkillsEditorProps> = ({ skills }) => {
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);

  const handleCreateNew = () => {
    setEditingSkill({
      id: 'sk-' + Date.now(),
      name: 'New Skill',
      icon: 'Code',
      category: 'Mobile',
      level: 80,
      displayOrder: skills.length + 1,
      enabled: true,
      floatingAnimation: true,
      showProficiency: true,
      brandColor: '#8065FF',
      description: '',
    });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { url } = await uploadPortfolioMedia(file, 'logos', 2);
      setEditingSkill((prev) => ({ ...prev, logoUrl: url }));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Logo upload failed');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill || !editingSkill.name) return;
    dataService.saveSkill(editingSkill as Skill);
    setEditingSkill(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this skill?')) {
      dataService.deleteSkill(id);
    }
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const list = [...skills];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const temp = list[index];
    list[index] = list[targetIdx];
    list[targetIdx] = temp;

    dataService.reorderSkills(list);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Cpu className="text-cyan-400" size={22} /> Skills & Technology Stack Editor
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Manage your dynamic skill grid, reorder, adjust proficiency percentages, and enable/disable items.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="px-5 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
        >
          <Plus size={16} /> Add Skill
        </button>
      </div>

      {editingSkill && (
        <form onSubmit={handleSave} className="glass-panel p-6 rounded-3xl border border-cyan-500/40 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-sm font-extrabold text-white uppercase">
              {editingSkill.id && skills.some((s) => s.id === editingSkill.id) ? 'Edit Skill' : 'Create Skill'}
            </h3>
            <button type="button" onClick={() => setEditingSkill(null)} className="p-1 rounded-full text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">SKILL NAME *</label>
              <input
                type="text"
                required
                value={editingSkill.name || ''}
                onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">LUCIDE ICON NAME</label>
              <input
                type="text"
                placeholder="Smartphone, Sparkles, Workflow, Flame, Terminal"
                value={editingSkill.icon || ''}
                onChange={(e) => setEditingSkill({ ...editingSkill, icon: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">CATEGORY</label>
              <select
                value={editingSkill.category || 'Mobile'}
                onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value as any })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10 bg-zinc-900"
              >
                <option value="Mobile">Mobile</option>
                <option value="AI & ML">AI & ML</option>
                <option value="Languages">Languages</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend & Cloud">Backend & Cloud</option>
                <option value="Tools & Automation">Tools & Automation</option>
                <option value="Web">Web</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">BRAND COLOR (HEX)</label>
              <input
                type="text"
                placeholder="#02569B"
                value={editingSkill.brandColor || ''}
                onChange={(e) => setEditingSkill({ ...editingSkill, brandColor: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-mono text-gray-400 block mb-1">CUSTOM SVG / IMAGE LOGO URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Optional custom logo URL"
                  value={editingSkill.logoUrl || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, logoUrl: e.target.value })}
                  className="flex-1 px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
                <label className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1 shrink-0">
                  <Upload size={13} /> Upload
                  <input type="file" accept="image/*,.svg" onChange={handleLogoUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">SHORT DESCRIPTION</label>
            <input
              type="text"
              value={editingSkill.description || ''}
              onChange={(e) => setEditingSkill({ ...editingSkill, description: e.target.value })}
              className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={editingSkill.enabled ?? true}
                onChange={(e) => setEditingSkill({ ...editingSkill, enabled: e.target.checked })}
                className="w-4 h-4 accent-cyan-400"
              />
              Enabled
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={editingSkill.floatingAnimation ?? true}
                onChange={(e) => setEditingSkill({ ...editingSkill, floatingAnimation: e.target.checked })}
                className="w-4 h-4 accent-indigo-400"
              />
              Floating 3D Animation
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={editingSkill.showProficiency ?? true}
                onChange={(e) => setEditingSkill({ ...editingSkill, showProficiency: e.target.checked })}
                className="w-4 h-4 accent-emerald-400"
              />
              Show Proficiency Publicly
            </label>
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">PROFICIENCY LEVEL: {editingSkill.level || 80}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={editingSkill.level || 80}
              onChange={(e) => setEditingSkill({ ...editingSkill, level: parseInt(e.target.value) })}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
            <button type="button" onClick={() => setEditingSkill(null)} className="px-4 py-2 rounded-xl glass-card text-xs font-semibold">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">
              Save Skill
            </button>
          </div>
        </form>
      )}

      {/* Skills Table List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {skills.map((skill, idx) => (
          <div key={skill.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex flex-col gap-1">
                <button onClick={() => handleMove(idx, 'up')} disabled={idx === 0} className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30">
                  <ArrowUp size={10} />
                </button>
                <button onClick={() => handleMove(idx, 'down')} disabled={idx === skills.length - 1} className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30">
                  <ArrowDown size={10} />
                </button>
              </div>

              <div className="p-2 rounded-xl bg-white/5 text-cyan-400">
                <TechLogo name={skill.name} size={20} brandColor={skill.brandColor} logoUrl={skill.logoUrl} />
              </div>

              <div>
                <div className="text-xs font-bold text-white">{skill.name}</div>
                <div className="text-[10px] text-gray-400 font-mono">{skill.category} • {skill.level}%</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setEditingSkill(skill)} className="p-1.5 rounded-lg glass-card text-indigo-400 hover:text-white">
                <Edit2 size={14} />
              </button>
              <button onClick={() => handleDelete(skill.id)} className="p-1.5 rounded-lg glass-card text-rose-400 hover:text-white">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
