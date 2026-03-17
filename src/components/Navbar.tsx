import { motion } from 'motion/react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Navbar = ({ currentPage, onPageChange }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Lo Studio', id: 'about' },
    { name: 'Lucia', id: 'lucia' },
    { name: 'Antonio', id: 'antonio' },
    { name: 'Contatti', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-primary/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onPageChange('home')}
            className="text-2xl font-display font-bold tracking-tight text-brand-primary cursor-pointer"
          >
            Fitness Life <span className="text-brand-accent italic">Studio</span>
          </button>
          <span className="hidden sm:inline text-brand-primary/50 text-xs tracking-wide">— sito dimostrativo</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={cn(
                "text-xs font-display font-bold tracking-[0.2em] uppercase transition-colors hover:text-brand-accent",
                currentPage === link.id ? "text-brand-accent" : "text-brand-primary/70"
              )}
            >
              {link.name}
            </button>
          ))}
          <div className="flex items-center space-x-4 ml-4 border-l border-brand-primary/10 pl-6">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-5 h-5 text-brand-primary/60 hover:text-brand-accent cursor-pointer transition-colors" />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-5 h-5 text-brand-primary/60 hover:text-brand-accent cursor-pointer transition-colors" />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-bg border-b border-brand-primary/5 px-6 py-8 flex flex-col space-y-6"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onPageChange(link.id);
                setIsOpen(false);
              }}
              className={cn(
                "text-xl font-serif text-left",
                currentPage === link.id ? "text-brand-accent" : "text-brand-primary"
              )}
            >
              {link.name}
            </button>
          ))}
        </motion.div>
      )}
    </nav>
  );
};
