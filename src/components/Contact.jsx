import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import { personalDetails } from '../constants';

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert('Message Sent!');
      setIsSubmitting(false);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-night-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 dark:text-white mb-6">
              Let's Work <span className="text-brand-primary">Together</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
              I'm always interested in hearing about new projects and opportunities.
            </p>

            <div className="space-y-6">
              <a href={`mailto:${personalDetails.email}`} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-night-800 rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-100 dark:border-night-700">
                <div className="p-3 bg-brand-secondary/10 rounded-full text-brand-secondary group-hover:bg-brand-secondary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">Email</p>
                  <p className="text-lg font-heading font-bold text-gray-900 dark:text-white">{personalDetails.email}</p>
                </div>
              </a>
              
              <a href={`tel:${personalDetails.phone}`} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-night-800 rounded-xl shadow-sm hover:shadow-md transition-all group border border-gray-100 dark:border-night-700">
                <div className="p-3 bg-brand-accent/10 rounded-full text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">Phone</p>
                  <p className="text-lg font-heading font-bold text-gray-900 dark:text-white">{personalDetails.phone}</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="bg-gray-50 dark:bg-night-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-night-700"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-night-900 border border-gray-200 dark:border-night-600 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all dark:text-white"
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-night-900 border border-gray-200 dark:border-night-600 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all dark:text-white"
                  placeholder="john@example.com" 
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea 
                  name="message"
                  required
                  rows="4"
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-night-900 border border-gray-200 dark:border-night-600 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all dark:text-white resize-none"
                  placeholder="Tell me about your project..." 
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-brand-primary hover:bg-violet-700 text-white font-heading font-bold rounded-xl shadow-lg shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;