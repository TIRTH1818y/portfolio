import React, { useState } from 'react';
import type { BlogPost } from '../../../types';
import { dataService } from '../../../services/dataService';
import { BookOpen, Plus, Trash2, Edit2, X } from 'lucide-react';

interface BlogEditorProps {
  posts: BlogPost[];
}

export const BlogEditor: React.FC<BlogEditorProps> = ({ posts }) => {
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);

  const handleCreateNew = () => {
    setEditingPost({
      id: 'post-' + Date.now(),
      title: 'New Developer Journal Entry',
      slug: 'new-journal-entry-' + Date.now(),
      coverImage: 'https://images.unsplash.com/photo-1618401471353-b98aedd04e11?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'Short summary excerpt...',
      content: 'Detailed article content written in markdown or plain text...',
      category: 'Flutter',
      tags: ['Flutter', 'AI', 'Python'],
      publishedDate: new Date().toISOString().split('T')[0],
      author: 'Sonigara Tirth',
      published: true,
      readTime: '4 min read',
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !editingPost.title) return;
    dataService.saveBlogPost(editingPost as BlogPost);
    setEditingPost(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this blog post?')) {
      dataService.deleteBlogPost(id);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-extrabold text-white uppercase tracking-tight flex items-center gap-2">
            <BookOpen className="text-rose-400" size={22} /> Blog & Articles CMS Editor
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Write, edit, publish developer journal posts and tutorials.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="px-5 py-2.5 rounded-xl bg-gradient-accent text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
        >
          <Plus size={16} /> New Article
        </button>
      </div>

      {editingPost && (
        <form onSubmit={handleSave} className="glass-panel p-6 sm:p-8 rounded-3xl border border-rose-500/40 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-base font-extrabold text-white uppercase">
              {editingPost.id && posts.some((p) => p.id === editingPost.id) ? 'Edit Article' : 'Write New Article'}
            </h3>
            <button type="button" onClick={() => setEditingPost(null)} className="p-1 rounded-full text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">TITLE *</label>
              <input
                type="text"
                required
                value={editingPost.title || ''}
                onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">CATEGORY *</label>
              <input
                type="text"
                required
                value={editingPost.category || ''}
                onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">COVER IMAGE URL *</label>
              <input
                type="url"
                required
                value={editingPost.coverImage || ''}
                onChange={(e) => setEditingPost({ ...editingPost, coverImage: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">READ TIME</label>
              <input
                type="text"
                value={editingPost.readTime || ''}
                onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">EXCERPT / SHORT SUMMARY *</label>
            <textarea
              rows={2}
              required
              value={editingPost.excerpt || ''}
              onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
              className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-gray-400 block mb-1">ARTICLE BODY CONTENT (Paragraphs / Markdown)</label>
            <textarea
              rows={8}
              required
              value={editingPost.content || ''}
              onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
              className="w-full px-4 py-2 rounded-xl glass-card text-xs text-white border border-white/10 font-mono leading-relaxed"
            />
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-white">
              <input
                type="checkbox"
                checked={editingPost.published ?? true}
                onChange={(e) => setEditingPost({ ...editingPost, published: e.target.checked })}
                className="w-4 h-4 rounded text-rose-500"
              />
              Published Article
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
            <button type="button" onClick={() => setEditingPost(null)} className="px-4 py-2 rounded-xl glass-card text-xs">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-accent text-white text-xs font-bold">Save Post</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={post.coverImage} alt={post.title} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <div className="text-xs font-bold text-white">{post.title}</div>
                <div className="text-[11px] text-gray-400 font-mono">{post.category} • {post.publishedDate}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono ${post.published ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-500/20 text-gray-400'}`}>
                {post.published ? 'Published' : 'Draft'}
              </span>
              <button onClick={() => setEditingPost(post)} className="p-1.5 rounded-lg glass-card text-indigo-400"><Edit2 size={14} /></button>
              <button onClick={() => handleDelete(post.id)} className="p-1.5 rounded-lg glass-card text-rose-400"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
