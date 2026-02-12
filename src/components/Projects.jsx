import { motion } from "framer-motion";

export default function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      description: "Modern portfolio built with React & Tailwind CSS.",
      image:
        "https://s3-alpha.figma.com/hub/file/4893892760/4a92437d-3e4e-4d15-9bab-225cfe73fa1a-cover.png",
      link: "#",
    },
    {
      title: "E-Commerce App",
      description: "Shopping platform with cart & payment integration.",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      link: "#",
    },
    {
      title: "Dashboard UI",
      description: "Animated admin dashboard with charts & analytics.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      link: "#",
    },
  ];

  return (
    <motion.section
      id="work"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-24 border-t border-gray-800/50"
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          Featured Work
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-gray-900/60 rounded-2xl overflow-hidden border border-gray-700/50 shadow-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  className="text-blue-400 hover:underline"
                >
                  View Live →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
