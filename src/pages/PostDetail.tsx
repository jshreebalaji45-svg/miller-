import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_POSTS } from '../data/mockData';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import CommentSection from '../components/CommentSection';
import PostCard from '../components/PostCard';
import { ArrowLeft, Share2, Bookmark } from 'lucide-react';

export default function PostDetail() {
  const { id } = useParams();
  const post = MOCK_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <h1 className="text-4xl font-serif italic">Story not found.</h1>
        <Link to="/" className="text-xs uppercase tracking-widest font-bold border-b border-[#1A1A1A] pb-1">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <header className="mb-16 space-y-12">
        <Link to="/" className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors">
          <ArrowLeft size={14} />
          <span>Back to Stories</span>
        </Link>

        <div className="space-y-6">
          <div className="flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/40">
            <span className="bg-[#1A1A1A]/5 px-2 py-1 rounded text-[#1A1A1A]">{post.category}</span>
            <span className="w-1 h-1 bg-[#1A1A1A]/20 rounded-full" />
            <span>{format(new Date(post.date), 'MMMM d, yyyy')}</span>
            <span className="w-1 h-1 bg-[#1A1A1A]/20 rounded-full" />
            <span>8 min read</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between pt-8 border-t border-[#1A1A1A]/5">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-[#1A1A1A]/5 flex items-center justify-center font-serif italic text-xl">
                {post.author[0]}
              </div>
              <div>
                <p className="text-sm font-bold">{post.author}</p>
                <p className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/40">Staff Writer</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-[#1A1A1A]/40">
              <button className="hover:text-[#1A1A1A] transition-colors"><Share2 size={20} /></button>
              <button className="hover:text-[#1A1A1A] transition-colors"><Bookmark size={20} /></button>
            </div>
          </div>
        </div>
      </header>

      <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-16">
        <img 
          src={post.image} 
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="prose prose-lg max-w-none prose-serif">
        <div className="text-[#1A1A1A]/80 leading-relaxed space-y-8 text-xl font-light">
          {post.content.split('\n').map((paragraph, i) => (
            <p key={i}>{paragraph.trim()}</p>
          ))}
        </div>
      </div>

      <CommentSection comments={post.comments} />

      <section className="mt-32 border-t border-[#1A1A1A]/5 pt-20">
        <h3 className="text-3xl font-serif italic mb-12 text-center">Continue Reading</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {MOCK_POSTS.filter(p => p.id !== post.id).slice(0, 2).map(p => (
            <div key={p.id}>
              <PostCard post={p} />
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
