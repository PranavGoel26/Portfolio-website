import React from 'react';
import { Github, Linkedin, Twitter, Download } from 'lucide-react';
import { personalDetails } from '../constants';

const Footer = () => (
  <footer className="bg-white dark:bg-night-900 border-t border-gray-200 dark:border-night-800 py-12">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
      
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-heading font-extrabold text-gray-900 dark:text-white mb-2">Pranav Goel</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Building digital experiences with code & creativity.
        </p>
      </div>

      <div className="flex gap-6">
        <a href={personalDetails.socials.github} target="_blank" rel="noreferrer" className="p-3 bg-gray-100 dark:bg-night-800 rounded-full text-gray-600 dark:text-gray-300 hover:bg-brand-primary hover:text-white transition-all">
          <Github size={20} />
        </a>
        <a href={personalDetails.socials.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-gray-100 dark:bg-night-800 rounded-full text-gray-600 dark:text-gray-300 hover:bg-brand-secondary hover:text-white transition-all">
          <Linkedin size={20} />
        </a>
        <a href={personalDetails.socials.twitter} target="_blank" rel="noreferrer" className="p-3 bg-gray-100 dark:bg-night-800 rounded-full text-gray-600 dark:text-gray-300 hover:bg-brand-accent hover:text-white transition-all">
          <Twitter size={20} />
        </a>
      </div>

      <a 
        href={personalDetails.resume} 
        download 
        className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-night-900 font-bold rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
      >
        Resume <Download size={18} />
      </a>

    </div>
    
  </footer>
);

export default Footer;