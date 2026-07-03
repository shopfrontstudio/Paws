import { motion } from "framer-motion";

interface ProcessStepProps {
  step: string;
  title: string;
  detail: string;
  index?: number;
  isLast?: boolean;
}

export default function ProcessStep({ step, title, detail, index = 0, isLast }: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="relative flex flex-1 flex-col items-center text-center"
    >
      {!isLast && (
        <div className="absolute top-9 left-1/2 hidden h-0.5 w-full bg-clay-200 md:block" />
      )}
      <div className="clay-clay relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full font-display text-xl font-semibold text-white">
        {step}
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-ink-800">{title}</h3>
      <p className="mt-2 max-w-[16rem] text-sm text-ink-600/80">{detail}</p>
    </motion.div>
  );
}
