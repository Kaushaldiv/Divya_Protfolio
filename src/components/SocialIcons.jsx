import { motion } from "framer-motion";

const socials = [
  {
    name: "LinkedIn",
    // LinkedIn deep link
    href: "https://www.linkedin.com/in/divya-koushal-354152288/",
    icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
  },
  {
    name: "Instagram",
    // Instagram deep link
    href: "https://www.instagram.com/#",
    icon: "https://cdn-icons-png.flaticon.com/512/174/174855.png",
  },
  {
    name: "WhatsApp",
    // WhatsApp app open + chat
    href: "https://wa.me/6262593793",
    icon: "https://cdn-icons-png.flaticon.com/512/733/733585.png",
  },
];

export default function SocialIcons() {
  return (
    <div className="flex gap-8 justify-center">
      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.2,
          }}
        >
          <img
            src={social.icon}
            alt={social.name}
            className="
              w-8 h-8 md:w-10 md:h-10
              object-contain
              transition-transform duration-300
            "
          />
        </motion.a>
      ))}
    </div>
  );
}
