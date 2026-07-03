import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

interface CredentialBadgeProps {
  title: string;
  detail: string;
  index?: number;
}

export default function CredentialBadge({ title, detail, index = 0 }: CredentialBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="clay flex items-start gap-4 p-6"
    >
      <div className="clay-sage flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
        <FaCertificate size={18} />
      </div>
      <div>
        <p className="font-display font-semibold text-ink-800">{title}</p>
        <p className="mt-1 text-sm text-ink-600/80">{detail}</p>
      </div>
    </motion.div>
  );
}
