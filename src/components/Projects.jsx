import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';
import { projects } from '../constants';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Projects = () => (
  <section id="projects" className="py-24 bg-white dark:bg-night-900">
    <div className="max-w-7xl mx-auto px-4">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 dark:text-white mb-6">
          Featured <span className="text-brand-secondary">Projects</span>
        </h2>
        <div className="h-1.5 w-24 bg-brand-secondary rounded-full"></div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4 }}
            className="bg-gray-50 dark:bg-night-800 rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 dark:shadow-night-900/50 border border-gray-100 dark:border-night-700 group"
          >
            <div className="p-8 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-secondary transition-colors">{project.title}</h3>
                  <span className="text-brand-accent font-bold text-sm tracking-wide uppercase">{project.role}</span>
                </div>
                <div className="p-3 bg-white dark:bg-night-700 rounded-full text-brand-primary group-hover:scale-110 transition-transform">
                  <Code size={24} />
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-4 py-1.5 text-xs font-bold bg-brand-primary/10 text-brand-primary rounded-full dark:bg-night-900 border border-brand-primary/20">
                    {t}
                  </span>
                ))}
              </div>
              
              <button className="w-full py-4 flex items-center justify-center gap-2 text-sm font-heading font-bold text-gray-800 dark:text-white bg-white dark:bg-night-700 hover:bg-brand-primary hover:text-white dark:hover:bg-brand-primary rounded-xl transition-all duration-300">
                View Details <ExternalLink size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;