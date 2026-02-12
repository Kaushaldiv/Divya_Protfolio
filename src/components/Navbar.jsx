import { motion } from 'framer-motion';

const navLinks = ['Home', 'About', 'Skills', 'Work', 'Contact'];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full bg-black/40 backdrop-blur-xl z-50 border-b border-gray-800/50"
    >
      <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
        <motion.div whileHover={{ scale: 1.05 }} className="text-2xl font-semi font-serif tracking-tight text-blue-400">
          Divya Koushal
        </motion.div>
        <ul className="flex space-x-10 text-sm uppercase tracking-wider">
          {navLinks.map((link) => (
            <motion.li key={link} whileHover={{ scale: 1.1, color: '#60a5fa' }}>
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}