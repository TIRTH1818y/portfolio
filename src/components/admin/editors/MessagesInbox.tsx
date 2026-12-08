import React, { useState } from 'react';
import type { ContactMessage } from '../../../types';
import { dataService } from '../../../services/dataService';
import { MessageSquare, Mail, Trash2, Clock, RefreshCw } from 'lucide-react';

interface MessagesInboxProps {
  messages: ContactMessage[];
}

export const MessagesInbox: React.FC<MessagesInboxProps> = ({ messages }) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await dataService.syncWithFirebase();
    setRefreshing(false);
  };

  const filtered = filterStatus === 'all'
    ? messages
    : messages.filter((m) => m.status === filterStatus);

  const handleStatusChange = (id: string, newStatus: ContactMessage['status']) => {
    dataService.updateMessageStatus(id, newStatus);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete message entry?')) {
      dataService.deleteContactMessage(id);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <MessageSquare className="text-amber-400" size={22} /> Contact Submissions Inbox
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Messages sent from the public website contact form appear here in real-time.
          </p>
        </div>

        {/* Filters & Refresh */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={handleRefresh}
            className="px-3 py-1.5 rounded-xl glass-card text-cyan-400 hover:text-white text-xs font-mono flex items-center gap-1.5 border border-white/10"
          >
            <RefreshCw size={12} className={refreshing ? 'animate-spin' : ''} /> Sync
          </button>
          {['all', 'new', 'read', 'replied', 'archived'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono capitalize transition-all ${
                filterStatus === st
                  ? 'bg-amber-500 text-black font-bold'
                  : 'glass-card text-gray-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center border border-white/10">
          <p className="text-gray-400 font-mono text-xs">No contact messages in this folder.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={`glass-card p-6 rounded-3xl border transition-all ${
                msg.status === 'new'
                  ? 'border-amber-500/50 bg-amber-950/10'
                  : 'border-white/10'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <h3 className="text-base font-extrabold text-white">{msg.name}</h3>
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Portfolio Inquiry')}`}
                    className="text-xs text-indigo-400 hover:underline font-mono flex items-center gap-1 mt-0.5"
                  >
                    <Mail size={13} /> {msg.email}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1">
                    <Clock size={12} /> {msg.date}
                  </span>

                  <select
                    value={msg.status}
                    onChange={(e) => handleStatusChange(msg.id, e.target.value as any)}
                    className="px-2.5 py-1 rounded-xl glass-card text-[11px] font-mono text-white bg-zinc-900 border border-white/10"
                  >
                    <option value="new">Status: New</option>
                    <option value="read">Status: Read</option>
                    <option value="replied">Status: Replied</option>
                    <option value="archived">Status: Archived</option>
                  </select>

                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="p-1.5 rounded-lg glass-card text-rose-400 hover:text-white"
                    title="Delete Message"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {msg.subject && (
                <div className="text-xs font-bold text-gray-200 mt-3 font-mono">
                  SUBJECT: {msg.subject}
                </div>
              )}

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed pt-2 whitespace-pre-line">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
