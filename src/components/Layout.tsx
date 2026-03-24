import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#E5E5E5]">
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/80 backdrop-blur-md border-b border-[#1A1A1A]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="text-2xl font-serif italic tracking-tight hover:opacity-70 transition-opacity">
              Lumina
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-widest font-medium">
              <Link to="/" className={location.pathname === '/' ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors'}>Home</Link>
              <Link to="/?category=Design" className="text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors">Design</Link>
              <Link to="/?category=Technology" className="text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors">Tech</Link>
              <Link to="/?category=Culture" className="text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors">Culture</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-[#1A1A1A]/5 rounded-full transition-colors">
                <Search size={20} />
              </button>
              <button 
                className="md:hidden p-2 hover:bg-[#1A1A1A]/5 rounded-full transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-20 left-0 right-0 bg-[#FAF9F6] border-b border-[#1A1A1A]/5 px-4 py-8"
            >
              <nav className="flex flex-col space-y-6 text-center text-lg font-serif italic">
                <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/?category=Design" onClick={() => setIsMenuOpen(false)}>Design</Link>
                <Link to="/?category=Technology" onClick={() => setIsMenuOpen(false)}>Technology</Link>
                <Link to="/?category=Culture" onClick={() => setIsMenuOpen(false)}>Culture</Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>

      <footer className="border-top border-[#1A1A1A]/5 py-20 mt-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif italic mb-8">Lumina</h2>
          <p className="text-[#1A1A1A]/50 text-sm max-w-md mx-auto mb-12">
            A curated space for thoughtful perspectives on design, technology, and culture.
          </p>
          <div className="flex justify-center space-x-8 text-xs uppercase tracking-widest font-medium text-[#1A1A1A]/50">
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Newsletter</a>
          </div>
          <p className="mt-20 text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/30">
            © 2024 Lumina. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
