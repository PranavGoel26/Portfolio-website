import React from 'react';
import { Sun, Moon } from 'lucide-react';

const Navbar = ({ darkMode, toggleTheme }) => (
  <nav className="fixed w-full z-50 bg-white/80 dark:bg-night-900/80 backdrop-blur-md border-b border-gray-200 dark:border-night-700 transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <h1 className="text-2xl font-heading font-extrabold bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
          Pranav Goel
        </h1>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-gray-700 dark:text-night-100 font-medium">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="hover:text-brand-primary transition font-heading"
              >
                {item}
              </a>
            ))}
          </div>
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full bg-gray-100 dark:bg-night-700 text-gray-800 dark:text-yellow-400 transition-transform hover:scale-110 hover:rotate-12"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;