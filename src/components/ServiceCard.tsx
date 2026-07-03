import { motion } from "framer-motion";
import type { ComponentType } from "react";
import { FaPaw, FaBone, FaHeart, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import type { services } from "../data/content";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  paw: FaPaw,
  bone: FaBone,
  heart: FaHeart,
};

interface ServiceCardProps {
  service: (typeof services)[number];
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = icons[service.icon] ?? FaPaw;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="clay flex h-full flex-col overflow-hidden p-3 pb-8"
    >
      <div className="relative h-40 overflow-hidden rounded-[1.4rem]">
        <img
          src={service.image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800/50 via-transparent to-transparent" />
        <div className="clay-clay absolute -bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-white">
          <Icon />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-9">
        <h3 className="font-display text-xl font-semibold text-ink-800">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-ink-600/80">{service.short}</p>
        <Link
          to={`/services#${service.slug}`}
          className="mt-6 inline-flex items-center gap-2 font-semibold text-clay-600 transition-transform hover:translate-x-1"
        >
          Learn more <FaArrowRight size={13} />
        </Link>
      </div>
    </motion.div>
  );
}
