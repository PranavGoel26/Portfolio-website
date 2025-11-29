import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import Avatar from '@mui/material/Avatar'; // Material UI Avatar
import { personalDetails } from '../constants';

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [delta, setDelta] = useState(150);
  const toRotate = personalDetails.name;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);
    return () => clearInterval(ticker);
  }, [text, delta]);

  const tick = () => {
    let fullText = toRotate;
    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(80);
    } else {
      setDelta(150);
    }

    if (!isDeleting && updatedText === fullText) {
      setDelta(2000);
      setIsDeleting(true);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setDelta(500);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-white to-purple-50 dark:from-night-900 dark:to-night-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="w-full md:w-1/2 flex justify-center md:justify-end"
          >
            <div className="relative group w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-[6px] border-white dark:border-night-900 shadow-2xl">
                 {/* MATERIAL UI AVATAR */}
                 <Avatar 
                    alt="Pranav Goel" 
                    src="https://ui-avatars.com/api/?name=Pranav+Goel&background=8b5cf6&color=fff&size=512" 
                    sx={{ width: '100%', height: '100%' }}
                    className="transform transition-transform hover:scale-110 duration-500"
                  />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="w-full md:w-1/2 text-center md:text-left"
          >
            <div className="inline-block px-4 py-1 mb-6 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary font-bold text-sm tracking-wide">
              {personalDetails.location} 📍
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
              Hi, I'm <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                {text}
              </span>
              <span className="animate-pulse text-brand-primary">|</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-heading font-semibold text-gray-600 dark:text-night-100 mb-6">
              {personalDetails.title}
            </h2>
            
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              {personalDetails.tagline}
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-5 mb-10">
              <a href="#contact" className="px-8 py-4 bg-brand-primary hover:bg-violet-700 text-white rounded-full font-heading font-bold transition-all shadow-lg shadow-brand-primary/30 hover:shadow-brand-primary/50 transform hover:-translate-y-1">
                Let's Talk
              </a>
              <a href="#projects" className="px-8 py-4 bg-white dark:bg-night-700 border border-gray-200 dark:border-night-600 text-gray-800 dark:text-white rounded-full font-heading font-bold hover:shadow-xl transition-all transform hover:-translate-y-1">
                View Work
              </a>
            </div>
            
            <div className="flex justify-center md:justify-start gap-6">
              <a href={personalDetails.socials.github} target="_blank" rel="noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-primary transition-all hover:scale-125">
                <Github size={30} />
              </a>
              <a href={personalDetails.socials.linkedin} target="_blank" rel="noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-brand-secondary dark:hover:text-brand-secondary transition-all hover:scale-125">
                <Linkedin size={30} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;