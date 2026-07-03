import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import type { testimonials } from "../data/content";

interface TestimonialCardProps {
  testimonial: (typeof testimonials)[number];
  index?: number;
  variant?: "clay" | "glass";
}

export default function TestimonialCard({ testimonial, index = 0, variant = "clay" }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
      className={`flex h-full flex-col p-7 ${variant === "glass" ? "glass" : "clay"}`}
    >
      <FaQuoteLeft className="text-2xl text-clay-300" />
      <p className="mt-4 flex-1 text-ink-700/90">"{testimonial.quote}"</p>
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="font-display font-semibold text-ink-800">{testimonial.name}</p>
          <p className="text-sm text-ink-600/70">{testimonial.location}</p>
        </div>
        <div className="flex gap-0.5 text-clay-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} size={13} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
