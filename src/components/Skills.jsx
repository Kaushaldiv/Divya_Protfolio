import { motion } from 'framer-motion';

const skills = [
  { name: 'React', icon: 'https://static.vecteezy.com/system/resources/thumbnails/066/796/630/small/a-blue-atomic-model-with-orbiting-paths-and-central-nucleus-symbolizes-science-and-energy-design-is-sleek-and-modern-representing-atomic-structure-and-physics-concepts-png.png' },
  { name: 'Tailwind CSS', icon: 'https://i.pinimg.com/1200x/08/a3/2f/08a32fc73758025add069aefdde61b80.jpg' },
  { name: 'JavaScript', icon: 'https://static.vecteezy.com/system/resources/previews/047/247/648/non_2x/3d-javascript-icon-symbols-of-software-language-png.png' },
  { name: 'Framer Motion', icon: 'https://tsh.io/_next/image?url=https%3A%2F%2Fa.storyblok.com%2Ff%2F294279%2Fda8a87421c%2Fwp-framer-motion-logo-1.png&w=1920&q=100' },
  { name: 'HTML', icon: 'https://static.vecteezy.com/system/resources/thumbnails/074/483/142/small/3d-html-code-icon-on-transparent-background-png.png' },
  { name: 'CSS', icon: 'https://static.vecteezy.com/system/resources/thumbnails/047/247/631/small/3d-css-icon-symbols-of-software-language-png.png' },
  { name: 'MongoDB', icon: 'https://w1.pngwing.com/pngs/676/507/png-transparent-mongodb-logo-table-mongodb-inc-attribute-database-management-system-java-opensource-software-xsl-xslt-green.png' },
  { name: 'WordPress', icon: 'https://www.freeiconspng.com/uploads/wordpress-logo-vector-png-21.png' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black/30">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-900/60 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 text-center hover:shadow-lg hover:shadow-blue-500/20 transition-shadow duration-300"
            >
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img
                  src={skill.icon}
                  alt={`${skill.name} icon`}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
              <p className="font-medium text-lg">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}