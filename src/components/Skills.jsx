import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../constants';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Skills = () => (
  <section id="skills" className="py-24 bg-gray-50 dark:bg-night-800 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 dark:text-white mb-4">
          Technical <span className="text-brand-primary">Skills</span>
        </h2>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-lg">My weapons of choice for conquering the web</p>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 perspective-1000"
      >
        {skills.map((skill, index) => (
          <motion.div 
            key={index}
            variants={fadeInUp}
            whileHover={{ 
              scale: 1.1, 
              rotateX: 10, 
              rotateY: -10,
              z: 50,
              transition: { duration: 0.2 }
            }}
            className="group relative p-6 rounded-2xl bg-white dark:bg-night-700 border border-gray-100 dark:border-night-600 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/20 transition-all duration-300 transform-style-3d"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-5xl mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300 drop-shadow-md">
              {skill.icon}
            </div>
            <h3 className="text-center font-heading font-bold text-lg text-gray-800 dark:text-white group-hover:text-brand-primary transition-colors">
              {skill.name}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;