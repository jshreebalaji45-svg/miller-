import { Post } from '../types';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { motion } from 'motion/react';

export default function PostCard({ post }: { post: Post }) {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/post/${post.id}`} className="block overflow-hidden rounded-lg mb-6 aspect-[4/3]">
        <img 
          src={post.image} 
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      
      <div className="space-y-3">
        <div className="flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]/40">
          <span>{post.category}</span>
          <span className="w-1 h-1 bg-[#1A1A1A]/20 rounded-full" />
          <span>{format(new Date(post.date), 'MMM d, yyyy')}</span>
        </div>
        
        <Link to={`/post/${post.id}`}>
          <h3 className="text-2xl font-serif leading-tight group-hover:text-[#1A1A1A]/60 transition-colors">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-[#1A1A1A]/60 text-sm leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>
        
        <Link 
          to={`/post/${post.id}`}
          className="inline-block text-[10px] uppercase tracking-widest font-bold border-b border-[#1A1A1A]/20 pb-1 hover:border-[#1A1A1A] transition-colors"
        >
          Read Story
        </Link>
      </div>
    </motion.article>
  );
}
