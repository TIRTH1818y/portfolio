import React, { useState } from 'react';
import type { PortfolioData } from '../../types';
import { dataService } from '../../services/dataService';
import { DynamicIcon } from '../common/DynamicIcon';
import { Send, CheckCircle2, AlertCircle, Mail, MapPin, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  data: PortfolioData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ data }) => {
  const profile = data.profile;
  const socialLinks = data.socialLinks?.filter((s) => s.enabled) || [];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Inquiry',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setStatus('submitting');

    try {
      // Add message to CMS database
      dataService.addContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      // Send direct email dispatch to sonigaratirth@gmail.com
      const targetEmail = data.siteSettings.contactEmail || 'sonigaratirth@gmail.com';
      try {
        await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: `[Portfolio Connection] ${formData.subject || 'New Inquiry'}`,
            message: formData.message,
            _replyto: formData.email,
          }),
        });
      } catch (e) {
        console.warn('FormSubmit dispatch notice:', e);
      }

      // Launch celebration confetti
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch (err) {}

      setStatus('success');
      setFormData({ name: '', email: '', subject: 'Project Inquiry', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-indigo-500" />
        <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">
          07 // GET IN TOUCH
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Info Box (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
              LET'S BUILD SOMETHING GREAT.
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed">
              Have a mobile app concept, an AI product, or an automation workflow in mind? Reach out and let's turn your ideas into functional code.
            </p>
          </div>

          <div className="space-y-4">
            <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-mono block uppercase">DIRECT EMAIL</span>
                <a href={`mailto:${data.siteSettings.contactEmail}`} className="text-sm font-bold text-white hover:text-indigo-400 transition-colors">
                  {data.siteSettings.contactEmail}
                </a>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-mono block uppercase">BASE LOCATION</span>
                <span className="text-sm font-bold text-white">{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Social Icons Bar */}
          <div>
            <span className="text-xs text-gray-400 font-mono block mb-3 uppercase">CONNECT ON SOCIALS:</span>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass-card text-gray-300 hover:text-white hover:border-indigo-500/50 hover:scale-105 transition-all flex items-center gap-2 text-xs font-semibold"
                >
                  <DynamicIcon name={s.icon} size={16} />
                  <span>{s.platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare size={20} className="text-indigo-400" /> Send a Message
            </h3>

            {status === 'success' && (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm flex items-center gap-3">
                <CheckCircle2 size={20} className="shrink-0 text-emerald-400" />
                <span>Thank you! Your message has been received and saved into the CMS inbox. Tirth will reply shortly.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs sm:text-sm flex items-center gap-3">
                <AlertCircle size={20} className="shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="Sonigara Tirth"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl glass-card text-xs sm:text-sm text-white placeholder-gray-500 border border-white/10 focus:outline-none focus:border-indigo-500/60 transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">YOUR EMAIL *</label>
                  <input
                    type="email"
                    required
                    placeholder="yourname@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl glass-card text-xs sm:text-sm text-white placeholder-gray-500 border border-white/10 focus:outline-none focus:border-indigo-500/60 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">SUBJECT</label>
                <input
                  type="text"
                  placeholder="Flutter App Inquiry / AI Consultation"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl glass-card text-xs sm:text-sm text-white placeholder-gray-500 border border-white/10 focus:outline-none focus:border-indigo-500/60 transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1.5 uppercase">YOUR MESSAGE *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe your project, features, timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl glass-card text-xs sm:text-sm text-white placeholder-gray-500 border border-white/10 focus:outline-none focus:border-indigo-500/60 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-2xl bg-gradient-accent text-white font-extrabold text-sm shadow-xl hover:shadow-indigo-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send size={18} /> Send Message to CMS
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
