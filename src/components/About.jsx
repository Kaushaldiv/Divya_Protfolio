import { motion } from "framer-motion";
import aboutme from "../assets/aboutme.png";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-16 md:py-24 border-t border-gray-800/50"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <motion.h2
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 md:mb-16"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center"
          >
            <img
              src={aboutme}
              alt="About Me"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-xl shadow-xl shadow-blue-500/30"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center md:text-left"
          >
            <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
              I am a Frontend Developer with 5 months of hands-on experience in
              building responsive and user-friendly web interfaces. I have
              worked with HTML, CSS, JavaScript, React.js, and Tailwind CSS to
              develop modern web applications. I focus on clean code, UI/UX best
              practices, and creating smooth user experiences across devices.
            </p>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
