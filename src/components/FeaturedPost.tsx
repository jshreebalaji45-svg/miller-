import { Post } from '../types';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { motion } from 'motion/react';

export default function FeaturedPost({ post }: { post: Post }) {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-[80vh] min-h-[600px] w-full mb-20 overflow-hidden rounded-2xl"
    >
      <img 
        src={post.image} 
        alt={post.title}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/20 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white max-w-3xl">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.3em] font-bold opacity-80">
            <span className="bg-white text-[#1A1A1A] px-2 py-1 rounded">Featured</span>
            <span>{post.category}</span>
            <span className="w-1 h-1 bg-white/40 rounded-full" />
            <span>{format(new Date(post.date), 'MMM d, yyyy')}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-serif leading-[1.1]">
            {post.title}
          </h1>
          
          <p className="text-lg opacity-80 font-light leading-relaxed max-w-xl">
            {post.excerpt}
          </p>
          
          <Link 
            to={`/post/${post.id}`}
            className="inline-block bg-white text-[#1A1A1A] px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-[#FAF9F6] transition-colors"
          >
            Read Full Story
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
