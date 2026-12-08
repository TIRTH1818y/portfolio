import React, { useState } from 'react';
import type { PortfolioData } from '../../types';
import { dataService } from '../../services/dataService';
import { Send, CheckCircle2, Mail, ExternalLink } from 'lucide-react';
import { InteractiveTerminal } from './InteractiveTerminal';

interface ContactRedesignProps {
  data: PortfolioData;
}

export const ContactRedesign: React.FC<ContactRedesignProps> = ({ data }) => {
  const adminEmail = data.siteSettings.contactEmail || 'sonigaratirth@gmail.com';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [transmitting, setTransmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [lastSentMsg, setLastSentMsg] = useState<{ name: string; email: string; subject: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setTransmitting(true);

    // Save to CMS local storage / Firebase inbox
    dataService.addContactMessage({
      name: formData.name,
      email: formData.email,
      subject: formData.subject || 'Direct Email Transmission',
      message: formData.message,
    });

    // Send direct email notification to sonigaratirth@gmail.com via FormSubmit API
    try {
      await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(adminEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `[Portfolio Direct Email] ${formData.subject || 'Connection Request from ' + formData.name}`,
          message: formData.message,
          _replyto: formData.email,
          _template: 'table',
        }),
      });
    } catch (err) {
      console.warn('FormSubmit direct email service dispatch notice:', err);
    }

    setLastSentMsg({ ...formData });
    setTransmitting(false);
    setSentSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const mailtoLink = lastSentMsg
    ? `mailto:${adminEmail}?subject=${encodeURIComponent(lastSentMsg.subject || 'Direct Connection Request')}&body=${encodeURIComponent(`Name: ${lastSentMsg.name}\nEmail: ${lastSentMsg.email}\n\nMessage:\n${lastSentMsg.message}`)}`
    : `mailto:${adminEmail}`;

  return (
    <section id="contact" className="py-24 px-6 sm:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block mb-2 flex items-center gap-2">
              <Mail size={14} /> (08) // CONNECT VIA EMAIL ONLY
            </span>
            <h2 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white font-heading">
              LET'S BUILD SOMETHING.
            </h2>
          </div>
          <div className="text-xs font-mono text-emerald-400 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            DIRECT EMAIL: {adminEmail}
          </div>
        </div>

        {/* Form & Terminal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Transmission Form */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-10 rounded-3xl border border-white/10 space-y-6">
              {sentSuccess ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <CheckCircle2 size={46} className="text-emerald-400 mx-auto animate-bounce" />
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight font-heading">
                    EMAIL TRANSMISSION DISPATCHED.
                  </h3>
                  <p className="text-xs text-emerald-300 font-mono leading-relaxed">
                    Your message has been directly transmitted to <strong className="text-white underline">{adminEmail}</strong> and saved in the CMS inbox.
                  </p>
                  
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={mailtoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                    >
                      <ExternalLink size={14} /> Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSentSuccess(false)}
                      className="px-5 py-2.5 rounded-xl glass-card text-white hover:bg-white/10 font-bold text-xs uppercase transition-all"
                    >
                      Send Another Email
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 font-mono flex items-center gap-2.5">
                    <Mail size={16} className="text-indigo-400 shrink-0" />
                    <span>Messages sent here are delivered directly to <strong>{adminEmail}</strong>.</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-400 uppercase">YOUR NAME *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Mercer"
                        className="w-full p-4 rounded-2xl glass-card bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-400 uppercase">YOUR EMAIL *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full p-4 rounded-2xl glass-card bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-gray-400 uppercase">SUBJECT</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Flutter Mobile App / AI Integration"
                      className="w-full p-4 rounded-2xl glass-card bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-gray-400 uppercase">MESSAGE TRANSMISSION *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here... it will be sent directly to sonigaratirth@gmail.com"
                      className="w-full p-4 rounded-2xl glass-card bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={transmitting}
                    data-cursor="SUBMIT"
                    className="w-full py-4 rounded-2xl bg-gradient-accent text-white font-extrabold text-xs uppercase tracking-widest hover:scale-[1.01] transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    {transmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>DISPATCHING EMAIL TO {adminEmail.toUpperCase()}...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND MESSAGE →</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Right Column: Interactive Terminal */}
          <div className="lg:col-span-5 space-y-6">
            <InteractiveTerminal data={data} />
          </div>
        </div>
      </div>
    </section>
  );
};
