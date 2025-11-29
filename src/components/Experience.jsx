import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../constants';

const Experience = () => (
  <section className="py-24 bg-gray-50 dark:bg-night-800">
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-center text-gray-900 dark:text-white mb-16">
        Experience
      </h2>
      
      <div className="relative border-l-4 border-brand-primary/20 ml-4 md:ml-0 space-y-16">
        {experience.map((exp) => (
          <motion.div 
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-16"
          >
            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-brand-primary border-4 border-white dark:border-night-900 shadow-lg shadow-brand-primary/50"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
              <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white">{exp.role}</h3>
              <span className="hidden sm:block text-gray-300 dark:text-gray-600 text-2xl">/</span>
              <span className="text-brand-secondary font-bold text-xl">{exp.company}</span>
            </div>
            <span className="inline-block px-3 py-1 bg-white dark:bg-night-700 text-gray-600 dark:text-gray-300 text-sm font-bold rounded-md mb-4 border border-gray-100 dark:border-night-600">
              {exp.period}
            </span>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {exp.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;