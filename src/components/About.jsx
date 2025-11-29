import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, Database, Server, Layers, Code } from 'lucide-react';

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const About = () => (
  <section id="about" className="py-24 bg-white dark:bg-night-900 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-16">
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInLeft}
          className="w-full md:w-1/2"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-1 w-12 bg-brand-primary rounded-full"></div>
            <span className="text-brand-primary font-bold tracking-wider uppercase text-sm">Who I Am</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Code, Creativity & <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-accent">Problem Solving.</span>
          </h2>
          
          <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
        
            <p>
                I’m <strong className="text-brand-primary">Pranav Goel</strong>, a Full Stack Developer from Delhi, India, focused on building fast, scalable and user-centric web applications. I work primarily with the MERN Stack and Next.js, where I enjoy transforming backend logic into seamless, responsive and intuitive interfaces.
            </p>
            
            <p>
                Right now, I'm expanding into  <strong className="text-gray-900 dark:text-white">DevOps</strong> to understand development beyond code — deployment pipelines, reliability, performance and how software behaves in production. I want to own the full journey from idea → build → deploy → scale.
            </p>
            <p>
                I believe in clarity over complexity, thoughtful development, and shipping products that actually solve problems.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInRight}
          className="w-full md:w-1/2 flex justify-center items-center relative"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-primary/20 rounded-full blur-[60px] animate-pulse"></div>

            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white dark:bg-night-800 rounded-2xl shadow-2xl flex items-center justify-center border border-gray-100 dark:border-night-600 z-10"
            >
              <Cpu className="text-brand-primary w-10 h-10" />
            </motion.div>

            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-dashed border-gray-300 dark:border-night-600 rounded-full"
            ></motion.div>

            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border border-gray-200 dark:border-night-700 rounded-full"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-night-800 p-2 rounded-full shadow-lg border border-gray-100 dark:border-night-600">
                <Code className="text-brand-secondary w-5 h-5" />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white dark:bg-night-800 p-2 rounded-full shadow-lg border border-gray-100 dark:border-night-600">
                <Database className="text-brand-accent w-5 h-5" />
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 p-3 bg-white/80 dark:bg-night-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 dark:border-night-600"
            >
              <Server className="text-green-500 w-6 h-6" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;