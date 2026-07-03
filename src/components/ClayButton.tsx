import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

type Variant = "solid" | "sage" | "soft" | "ghost";

interface ClayButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  solid: "clay-clay text-white",
  sage: "clay-sage text-white",
  soft: "clay text-ink-700",
  ghost: "bg-transparent text-ink-700 shadow-none border-2 border-ink-700/15 hover:border-clay-400/60",
};

export default function ClayButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "solid",
  className = "",
  icon,
}: ClayButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display font-medium tracking-wide transition-shadow duration-200 ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      {children}
      {icon}
    </>
  );

  const motionProps = {
    whileHover: { y: -3, scale: 1.02 },
    whileTap: { y: 1, scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 20 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} onClick={onClick}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={classes} target="_blank" rel="noreferrer">
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
