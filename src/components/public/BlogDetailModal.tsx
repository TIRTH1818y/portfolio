import React, { useEffect } from 'react';
import type { BlogPost } from '../../types';
import { X, Calendar, Clock, User, Tag } from 'lucide-react';

interface BlogDetailModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogDetailModal: React.FC<BlogDetailModalProps> = ({ post, onClose }) => {
  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl glass-panel border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-black/60 text-gray-300 hover:text-white hover:bg-black border border-white/20 transition-all"
        >
          <X size={20} />
        </button>

        {/* Cover Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gray-900">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/80 text-white border border-indigo-400/40">
              {post.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              {post.title}
            </h2>
          </div>
        </div>

        {/* Post Metadata & Content */}
        <div className="p-6 sm:p-10 space-y-6 max-h-[60vh] overflow-y-auto">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400 border-b border-white/10 pb-4">
            <div className="flex items-center gap-1.5"><User size={14} className="text-indigo-400" /> {post.author}</div>
            <div className="flex items-center gap-1.5"><Calendar size={14} className="text-cyan-400" /> {post.publishedDate}</div>
            <div className="flex items-center gap-1.5"><Clock size={14} className="text-emerald-400" /> {post.readTime}</div>
          </div>

          <div className="text-gray-200 leading-relaxed text-sm sm:text-base space-y-4 whitespace-pre-line">
            {post.content}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="pt-6 border-t border-white/10 flex items-center gap-2">
              <Tag size={14} className="text-indigo-400" />
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-gray-300">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
