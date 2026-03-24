import React from 'react';
import { Comment } from '../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';

export default function CommentSection({ comments: initialComments }: { comments: Comment[] }) {
  const [comments, setComments] = React.useState(initialComments);
  const [author, setAuthor] = React.useState('');
  const [content, setContent] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !content) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author,
      content,
      date: new Date().toISOString(),
    };

    setComments([newComment, ...comments]);
    setAuthor('');
    setContent('');
  };

  return (
    <section className="mt-20 border-t border-[#1A1A1A]/5 pt-20">
      <h3 className="text-3xl font-serif italic mb-12">Thoughts & Reflections</h3>
      
      <form onSubmit={handleSubmit} className="mb-16 space-y-6 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/50">Name</label>
            <input 
              type="text" 
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full bg-white border border-[#1A1A1A]/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] transition-colors"
              placeholder="Your name"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/50">Comment</label>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-white border border-[#1A1A1A]/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] transition-colors min-h-[120px]"
            placeholder="Share your thoughts..."
          />
        </div>
        <button 
          type="submit"
          className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-[#1A1A1A]/80 transition-colors"
        >
          Post Comment
        </button>
      </form>

      <div className="space-y-12 max-w-2xl">
        {comments.map((comment) => (
          <motion.div 
            key={comment.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-2"
          >
            <div className="flex items-center space-x-3">
              <span className="font-serif italic text-lg">{comment.author}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/30">
                {format(new Date(comment.date), 'MMM d, yyyy')}
              </span>
            </div>
            <p className="text-[#1A1A1A]/70 text-sm leading-relaxed">
              {comment.content}
            </p>
          </motion.div>
        ))}
        {comments.length === 0 && (
          <p className="text-[#1A1A1A]/30 italic text-sm">No comments yet. Be the first to share your thoughts.</p>
        )}
      </div>
    </section>
  );
}
