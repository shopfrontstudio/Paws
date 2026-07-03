import { motion } from "framer-motion";
import { FaClock, FaGraduationCap, FaHandHoldingHeart } from "react-icons/fa";

const icons = [FaClock, FaGraduationCap, FaHandHoldingHeart];

interface ValueCardProps {
  title: string;
  detail: string;
  index?: number;
}

export default function ValueCard({ title, detail, index = 0 }: ValueCardProps) {
  const Icon = icons[index % icons.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="clay flex flex-col items-center p-8 text-center"
    >
      <div className="clay-clay flex h-16 w-16 items-center justify-center rounded-full text-2xl text-white">
        <Icon />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-ink-800">{title}</h3>
      <p className="mt-2 text-ink-600/80">{detail}</p>
    </motion.div>
  );
}
