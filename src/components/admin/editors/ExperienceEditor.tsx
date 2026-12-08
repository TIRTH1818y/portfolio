import React, { useState } from 'react';
import type { PortfolioData, Experience, Education, Certification } from '../../../types';
import { dataService } from '../../../services/dataService';
import { Briefcase, GraduationCap, Award, Plus, Trash2, Edit2 } from 'lucide-react';

interface ExperienceEditorProps {
  data: PortfolioData;
}

export const ExperienceEditor: React.FC<ExperienceEditorProps> = ({ data }) => {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const certifications = data.certifications || [];

  const [editingExp, setEditingExp] = useState<Partial<Experience> | null>(null);
  const [editingEdu, setEditingEdu] = useState<Partial<Education> | null>(null);
  const [editingCert, setEditingCert] = useState<Partial<Certification> | null>(null);

  // EXPERIENCE SAVE
  const handleSaveExp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp || !editingExp.role) return;
    dataService.saveExperience(editingExp as Experience);
    setEditingExp(null);
  };

  // EDUCATION SAVE
  const handleSaveEdu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu || !editingEdu.institution) return;
    dataService.saveEducation(editingEdu as Education);
    setEditingEdu(null);
  };

  // CERTIFICATION SAVE
  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert || !editingCert.name) return;
    dataService.saveCertification(editingCert as Certification);
    setEditingCert(null);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* 1. WORK EXPERIENCE SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h2 className="text-lg font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Briefcase className="text-indigo-400" size={20} /> Work History Timeline
          </h2>
          <button
            onClick={() =>
              setEditingExp({
                id: 'exp-' + Date.now(),
                company: 'Company / Project',
                role: 'Role Title',
                location: 'Rajkot, Gujarat',
                startDate: '2024',
                endDate: 'Present',
                current: true,
                description: 'Overview of work responsibilities and achievements.',
                responsibilities: [],
                technologies: ['Flutter', 'Python'],
                displayOrder: experiences.length + 1,
              })
            }
            className="px-4 py-2 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Experience
          </button>
        </div>

        {editingExp && (
          <form onSubmit={handleSaveExp} className="glass-panel p-6 rounded-3xl border border-indigo-500/40 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Role Title *"
                value={editingExp.role || ''}
                onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
              />
              <input
                type="text"
                required
                placeholder="Company / Client *"
                value={editingExp.company || ''}
                onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
              <input
                type="text"
                placeholder="Location"
                value={editingExp.location || ''}
                onChange={(e) => setEditingExp({ ...editingExp, location: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Start Date"
                  value={editingExp.startDate || ''}
                  onChange={(e) => setEditingExp({ ...editingExp, startDate: e.target.value })}
                  className="w-1/2 px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
                <input
                  type="text"
                  placeholder="End Date"
                  value={editingExp.endDate || ''}
                  onChange={(e) => setEditingExp({ ...editingExp, endDate: e.target.value })}
                  className="w-1/2 px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
                />
              </div>
            </div>

            <textarea
              rows={3}
              placeholder="Description story..."
              value={editingExp.description || ''}
              onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingExp(null)} className="px-4 py-2 rounded-xl glass-card text-xs">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">
                Save
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {experiences.map((exp) => (
            <div key={exp.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">{exp.role} <span className="text-indigo-400">@ {exp.company}</span></div>
                <div className="text-xs text-gray-400 font-mono">{exp.startDate} - {exp.endDate} • {exp.location}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingExp(exp)} className="p-1.5 rounded-lg glass-card text-indigo-400"><Edit2 size={14} /></button>
                <button onClick={() => dataService.deleteExperience(exp.id)} className="p-1.5 rounded-lg glass-card text-rose-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. EDUCATION SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h2 className="text-lg font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <GraduationCap className="text-cyan-400" size={20} /> Education Records
          </h2>
          <button
            onClick={() =>
              setEditingEdu({
                id: 'edu-' + Date.now(),
                institution: 'Geetanjali Group of Colleges',
                degree: 'Master of Computer Applications (MCA)',
                course: 'Computer Science',
                startYear: '2023',
                endYear: 'Present',
                description: 'Advanced Software Engineering & AI',
                displayOrder: education.length + 1,
              })
            }
            className="px-4 py-2 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Education
          </button>
        </div>

        {editingEdu && (
          <form onSubmit={handleSaveEdu} className="glass-panel p-6 rounded-3xl border border-cyan-500/40 space-y-3">
            <input
              type="text"
              required
              placeholder="Institution Name *"
              value={editingEdu.institution || ''}
              onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
            />
            <input
              type="text"
              placeholder="Degree Title"
              value={editingEdu.degree || ''}
              onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingEdu(null)} className="px-4 py-2 rounded-xl glass-card text-xs">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">Save Education</button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">{edu.institution}</div>
                <div className="text-xs text-cyan-400 font-mono">{edu.degree} ({edu.startYear} - {edu.endYear})</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingEdu(edu)} className="p-1.5 rounded-lg glass-card text-indigo-400"><Edit2 size={14} /></button>
                <button onClick={() => dataService.deleteEducation(edu.id)} className="p-1.5 rounded-lg glass-card text-rose-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. CERTIFICATIONS SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h2 className="text-lg font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <Award className="text-emerald-400" size={20} /> Certifications & Badges
          </h2>
          <button
            onClick={() =>
              setEditingCert({
                id: 'cert-' + Date.now(),
                name: 'New Certification',
                issuer: 'Issuer Org',
                date: '2024',
                description: 'Certification details...',
                displayOrder: certifications.length + 1,
              })
            }
            className="px-4 py-2 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Certification
          </button>
        </div>

        {editingCert && (
          <form onSubmit={handleSaveCert} className="glass-panel p-6 rounded-3xl border border-emerald-500/40 space-y-3">
            <input
              type="text"
              required
              placeholder="Certification Title *"
              value={editingCert.name || ''}
              onChange={(e) => setEditingCert({ ...editingCert, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
            />
            <input
              type="text"
              placeholder="Issuer Organization"
              value={editingCert.issuer || ''}
              onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingCert(null)} className="px-4 py-2 rounded-xl glass-card text-xs">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">Save Certification</button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {certifications.map((cert) => (
            <div key={cert.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">{cert.name}</div>
                <div className="text-xs text-emerald-400 font-mono">{cert.issuer} • {cert.date}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingCert(cert)} className="p-1.5 rounded-lg glass-card text-indigo-400"><Edit2 size={14} /></button>
                <button onClick={() => dataService.deleteCertification(cert.id)} className="p-1.5 rounded-lg glass-card text-rose-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
