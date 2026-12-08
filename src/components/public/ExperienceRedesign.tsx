import React from 'react';
import type { PortfolioData } from '../../types';
import { Briefcase, Calendar, MapPin, GraduationCap, Award } from 'lucide-react';
import { TechLogo } from '../common/TechLogo';

interface ExperienceRedesignProps {
  data: PortfolioData;
}

export const ExperienceRedesign: React.FC<ExperienceRedesignProps> = ({ data }) => {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const certifications = data.certifications || [];

  return (
    <section id="experience" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2">
              (04) // CAREER & EDUCATION
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
              EXPERIENCE
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-500 uppercase">
            3D DIGITAL BEAM TIMELINE
          </div>
        </div>

        {/* 3D Glowing Timeline Grid */}
        <div className="relative pl-6 sm:pl-12 border-l-2 border-gradient-to-b from-indigo-500 via-cyan-500 to-transparent space-y-12">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] sm:-left-[55px] top-1.5 w-5 h-5 rounded-full bg-zinc-950 border-2 border-indigo-400 group-hover:scale-125 group-hover:bg-indigo-500 transition-all shadow-[0_0_15px_rgba(99,102,241,0.8)]" />

              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-indigo-500/50 transition-all space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-heading">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-indigo-400 flex items-center gap-2 mt-1">
                      <Briefcase size={15} />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-cyan-400" />
                      {exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-rose-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Responsibilities list */}
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                      KEY DELIVERABLES & RESPONSIBILITIES
                    </span>
                    <ul className="space-y-1 text-xs text-gray-300">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="text-indigo-400 font-bold">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Badges */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-gray-200 flex items-center gap-1.5">
                        <TechLogo name={tech} size={13} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          {/* Education Box */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2.5 font-heading">
              <GraduationCap size={20} className="text-cyan-400" /> ACADEMIC EDUCATION
            </h3>
            {education.map((edu) => (
              <div key={edu.id} className="space-y-2 border-l-2 border-cyan-400/40 pl-4">
                <div className="text-base font-bold text-white">{edu.degree}</div>
                <div className="text-xs text-indigo-400 font-mono">{edu.institution}</div>
                <div className="text-xs text-gray-400 font-mono">{edu.startYear} — {edu.endYear}</div>
                <p className="text-xs text-gray-300">{edu.description}</p>
              </div>
            ))}
          </div>

          {/* Certifications Box */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2.5 font-heading">
              <Award size={20} className="text-amber-400" /> CERTIFICATIONS & CREDENTIALS
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="space-y-1 border-l-2 border-amber-400/40 pl-4">
                  <div className="text-base font-bold text-white">{cert.name}</div>
                  <div className="text-xs text-amber-400 font-mono">{cert.issuer} • {cert.date}</div>
                  <p className="text-xs text-gray-300">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
