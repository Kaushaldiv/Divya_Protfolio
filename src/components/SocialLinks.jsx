import { FaWhatsapp, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function SocialLinks() {
  return (
    <div className="flex gap-6 mt-6">
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        className="text-3xl text-green-500 hover:scale-125 transition"
      >
        <FaWhatsapp />
      </a>

      <a
        href="https://linkedin.com/in/yourusername"
        target="_blank"
        className="text-3xl text-blue-500 hover:scale-125 transition"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://instagram.com/yourusername"
        target="_blank"
        className="text-3xl text-pink-500 hover:scale-125 transition"
      >
        <FaInstagram />
      </a>
    </div>
  );
}
