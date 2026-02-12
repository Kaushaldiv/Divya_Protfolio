import { motion } from 'framer-motion';
import SocialIcons from './SocialIcons';
import divyaPhoto from '../assets/divya.png';  // Adjust path if your folder structure is different

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 20, repeat: Infinity }} className="absolute top-20 left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
        <motion.div animate={{ scale: [1.2, 1, 1.2] }} transition={{ duration: 18, repeat: Infinity }} className="absolute bottom-10 right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10 max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.h1 variants={item} className="text-5xl md:text-7xl font-semi font-serif leading-tight">
            <span className="text-blue-400">Divya</span> Koushal
          </motion.h1>
          <motion.p variants={item} className="text-2xl md:text-3xl text-gray-300">Frontend Developer</motion.p>
          <motion.p variants={item} className="text-lg md:text-xl text-gray-400 max-w-lg">
            Detail-oriented frontend developer experienced in building scalable and maintainable UI components. Passionate about creating seamless user experiences and writing clean, efficient code.
          </motion.p>
          <motion.div variants={item} className="flex gap-6">
            <motion.a href="#contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-blue-600 rounded-full font-medium shadow-lg shadow-blue-500/20">
              Get in Touch
            </motion.a>
            <motion.a href="#work" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 border border-gray-600 hover:border-blue-500 rounded-full font-medium">
              View Work
            </motion.a>
          </motion.div>
          
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9, x: 100 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.2 }} className="hidden md:flex justify-center">
          <motion.img whileHover={{ scale: 1.05 }} src={divyaPhoto} alt="Developer" className="w-full max-w-md rounded-full shadow-xl shadow-blue-500/30 border border-gray-700/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}