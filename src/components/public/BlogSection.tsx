import React, { useState } from 'react';
import type { PortfolioData, BlogPost } from '../../types';
import { BlogDetailModal } from './BlogDetailModal';
import { ArrowUpRight, Calendar, Clock, BookOpen } from 'lucide-react';

interface BlogSectionProps {
  data: PortfolioData;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ data }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const posts = data.blogPosts?.filter((b) => b.published) || [];

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="py-24 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-px bg-cyan-400" />
        <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
          06 // ARTICLES & INSIGHTS
        </span>
      </div>

      <div className="mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight gradient-text">
          DEVELOPER JOURNAL
        </h2>
        <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
          Thoughts on Flutter mobile development, AI workflows, Python automation, and software engineering.
        </p>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            onClick={() => setActivePost(post)}
            className="glass-card rounded-3xl overflow-hidden border border-white/10 group cursor-pointer hover:border-cyan-500/40 transition-all flex flex-col justify-between"
          >
            <div className="relative h-56 w-full overflow-hidden bg-gray-900">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 glass-card px-3 py-1 rounded-full text-xs font-mono font-medium text-white border border-white/20">
                {post.category}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-4 text-xs font-mono text-gray-400 mb-2">
                  <span className="flex items-center gap-1"><Calendar size={13} /> {post.publishedDate}</span>
                  <span className="flex items-center gap-1"><Clock size={13} /> {post.readTime}</span>
                </div>

                <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 mt-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-white group-hover:text-cyan-400">
                <span className="flex items-center gap-1.5"><BookOpen size={14} /> Read Article</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <BlogDetailModal post={activePost} onClose={() => setActivePost(null)} />
    </section>
  );
};
