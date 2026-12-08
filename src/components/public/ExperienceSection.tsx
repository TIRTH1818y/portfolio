import React from 'react';
import type { PortfolioData } from '../../types';
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

interface ExperienceSectionProps {
  data: PortfolioData;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ data }) => {
  const experiences = data.experiences || [];
  const education = data.education || [];
  const certifications = data.certifications || [];

  return (
    <section id="experience" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-cyan-400" />
        <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
          04 // EXPERIENCE & EDUCATION
        </span>
      </div>

      <div className="mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
          JOURNEY & BACKGROUND
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Work Experience Timeline (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-lg mb-6">
            <Briefcase size={20} /> Work & Project History
          </div>

          <div className="relative pl-6 space-y-8 border-l border-white/10">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-zinc-950 group-hover:scale-125 transition-transform" />

                <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-extrabold text-white">{exp.role}</h3>
                      <div className="text-sm font-semibold text-indigo-400">{exp.company}</div>
                    </div>
                    <div className="glass-card px-3 py-1 rounded-full text-xs font-mono text-gray-300 flex items-center gap-1.5">
                      <Calendar size={13} /> {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <MapPin size={13} /> {exp.location}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{exp.description}</p>

                  {/* Responsibilities */}
                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <ul className="space-y-1.5 pt-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                          <span className="text-indigo-400 font-bold">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {exp.technologies?.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/5 text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Education & Certifications (5 cols) */}
        <div className="lg:col-span-5 space-y-10">
          {/* Education */}
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-6">
              <GraduationCap size={20} /> Education
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-2">
                  <h3 className="text-base font-extrabold text-white">{edu.institution}</h3>
                  <div className="text-xs font-semibold text-cyan-400">{edu.degree}</div>
                  <div className="text-xs text-gray-400 font-mono">{edu.course} ({edu.startYear} - {edu.endYear})</div>
                  <p className="text-xs text-gray-300 pt-2 leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg mb-6">
              <Award size={20} /> Certifications
            </div>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="glass-card p-5 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">{cert.name}</h4>
                    <span className="text-[11px] font-mono text-emerald-400 shrink-0">{cert.date}</span>
                  </div>
                  <div className="text-xs text-gray-400 font-mono">{cert.issuer}</div>
                  <p className="text-xs text-gray-300 leading-relaxed">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
