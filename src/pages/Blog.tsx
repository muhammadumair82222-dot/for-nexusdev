import { useState } from 'react';
import { blogPosts } from '../data';
import { Search, Calendar, User, ArrowRight, X, Clock, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BlogPost } from '../types';

interface BlogProps {
  darkMode: boolean;
}

export default function Blog({ darkMode }: BlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const categories = ['All', 'Enterprise Tech', 'POS Systems', 'AI Solutions'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* 1. Header Banner */}
      <section className="text-left max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
          Our Knowledge Hub
        </div>
        <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Insights On Enterprise Systems &<br />
          <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
            Digital Transformation
          </span>
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Explore technical insights, guides, and strategic viewpoints compiled by M. Umair and our software architecture teams. Optimize checkout workflows, secure enterprise servers, and design intelligent databases.
        </p>
      </section>

      {/* 2. Search & Filters Panel */}
      <section className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800/10 pb-6">
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand-royal text-white border-brand-royal'
                  : darkMode
                    ? 'border-slate-800 hover:bg-slate-800 text-slate-300'
                    : 'border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search articles & tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full text-xs pl-9 pr-4 py-2 rounded-xl border outline-none transition-all ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-white focus:border-brand-royal'
                : 'bg-white border-slate-200 text-slate-800 focus:border-brand-royal'
            }`}
          />
        </div>
      </section>

      {/* 3. Blog List Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className={`rounded-3xl border overflow-hidden flex flex-col justify-between group hover:border-brand-royal/40 transition-all ${
              darkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div>
              {/* Photo */}
              <div className="h-48 overflow-hidden bg-slate-900 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 px-2.5 py-0.5 bg-brand-royal text-white rounded text-[10px] font-bold uppercase font-mono tracking-wider">
                  {post.category}
                </span>
              </div>

              {/* Text info */}
              <div className="p-5 text-left space-y-3">
                <div className="flex items-center gap-3 text-[10px] text-slate-500 font-mono">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                </div>

                <h4 className={`text-sm sm:text-base font-extrabold line-clamp-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {post.title}
                </h4>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </div>

            {/* Read CTA */}
            <div className="p-5 pt-0 text-left">
              <button
                onClick={() => setReadingPost(post)}
                className="text-xs text-brand-royal font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="col-span-1 md:col-span-3 text-center py-12 text-slate-500 text-xs">
            No articles found matching your query. Try typing: "ERP", "POS", or "AI".
          </div>
        )}
      </section>

      {/* 4. FULL ARTICLE READER POPUP MODAL */}
      <AnimatePresence>
        {readingPost && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`max-w-3xl w-full max-h-[85vh] rounded-3xl p-5 sm:p-8 shadow-2xl border flex flex-col justify-between overflow-hidden ${
                darkMode ? 'bg-brand-dark border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-4 border-slate-800/10 shrink-0">
                <span className="text-xs font-bold text-brand-royal uppercase font-mono tracking-wider">
                  {readingPost.category} // Reading Room
                </span>
                <button
                  onClick={() => setReadingPost(null)}
                  className={`p-2 rounded-xl border cursor-pointer ${
                    darkMode ? 'border-slate-800 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <X className="w-4.5 h-4.5 text-slate-500" />
                </button>
              </div>

              {/* Scrollable Article Text */}
              <div className="flex-1 overflow-y-auto space-y-6 pr-1 text-left">
                {/* Large Cover */}
                <div className="h-60 rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src={readingPost.image}
                    alt={readingPost.title}
                    className="w-full h-full object-cover opacity-85"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><User className="w-4 h-4" /> Author: {readingPost.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Billed: {readingPost.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Length: {readingPost.readTime}</span>
                  </div>
                  <h2 className={`text-xl sm:text-2xl font-extrabold font-display leading-tight ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {readingPost.title}
                  </h2>
                </div>

                {/* Subheadings and split text blocks to mock a rich Markdown view elegantly */}
                <div className={`text-xs sm:text-sm leading-relaxed space-y-4 font-normal ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {readingPost.content.split('\n\n').map((paragraph, index) => {
                    if (paragraph.startsWith('###')) {
                      return (
                        <h4 key={index} className={`text-sm sm:text-base font-extrabold font-display pt-3 ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {paragraph.replace('###', '').trim()}
                        </h4>
                      );
                    }
                    return (
                      <p key={index}>
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Article tags matrix */}
                <div className="pt-6 border-t border-slate-800/10 flex flex-wrap gap-2">
                  {readingPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase ${
                        darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/10 shrink-0 text-center">
                <button
                  onClick={() => setReadingPost(null)}
                  className="px-6 py-2.5 bg-brand-royal hover:bg-brand-royal/90 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
