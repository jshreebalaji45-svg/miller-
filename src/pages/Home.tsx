import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_POSTS, CATEGORIES } from '../data/mockData';
import FeaturedPost from '../components/FeaturedPost';
import PostCard from '../components/PostCard';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const categoryFilter = searchParams.get('category');
  
  const filteredPosts = MOCK_POSTS.filter(post => {
    const matchesCategory = !categoryFilter || post.category === categoryFilter;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = MOCK_POSTS.find(p => p.featured) || MOCK_POSTS[0];

  return (
    <div className="space-y-20">
      {!categoryFilter && !searchQuery && <FeaturedPost post={featuredPost} />}
      
      <section className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-[#1A1A1A]/5 pb-12">
          <div className="space-y-2">
            <h2 className="text-4xl font-serif italic">
              {categoryFilter ? categoryFilter : 'Latest Stories'}
            </h2>
            <p className="text-[#1A1A1A]/40 text-xs uppercase tracking-widest font-bold">
              {filteredPosts.length} Stories Found
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30 group-focus-within:text-[#1A1A1A] transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-[#1A1A1A]/10 rounded-full text-sm focus:outline-none focus:border-[#1A1A1A] transition-colors w-full sm:w-64"
              />
            </div>
            
            <div className="flex items-center space-x-4 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
              <button 
                onClick={() => setSearchParams({})}
                className={`text-[10px] uppercase tracking-widest font-bold px-4 py-2 rounded-full transition-colors whitespace-nowrap ${!categoryFilter ? 'bg-[#1A1A1A] text-white' : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/50 hover:border-[#1A1A1A]'}`}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSearchParams({ category: cat })}
                  className={`text-[10px] uppercase tracking-widest font-bold px-4 py-2 rounded-full transition-colors whitespace-nowrap ${categoryFilter === cat ? 'bg-[#1A1A1A] text-white' : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/50 hover:border-[#1A1A1A]'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredPosts.map((post) => (
            <div key={post.id}>
              <PostCard post={post} />
            </div>
          ))}
        </div>
        
        {filteredPosts.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <p className="text-2xl font-serif italic text-[#1A1A1A]/30">No stories found matching your search.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSearchParams({}); }}
              className="text-xs uppercase tracking-widest font-bold border-b border-[#1A1A1A] pb-1"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
