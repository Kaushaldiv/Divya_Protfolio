import { motion } from 'framer-motion';
import SocialIcons from './SocialIcons';

export default function Contact() {
  return (
    <motion.section 
      id="contact" 
      initial={{ opacity: 0 }} 
      whileInView={{ opacity: 1 }} 
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="py-24 border-t border-gray-800/50 bg-gradient-to-b from-black to-gray-900"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ y: 50, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold mb-10 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          Let's Connect
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto leading-relaxed"
        >
          Open for freelance, full-time roles, collaborations, or just a chat about tech, design, or anything in between.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex justify-center mb-16"
        >
          <SocialIcons />
        </motion.div>
        
        <motion.a
          href="mailto:divya2001kaushal@gmail.com"
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          transition={{ delay: 0.7, duration: 0.8 }}
          className="inline-block text-lg md:text-xl text-gray-400 hover:text-white transition-colors duration-300"
        >
          divya2001kaushal@gmail.com
        </motion.a>
      </div>
    </motion.section>
  );
}