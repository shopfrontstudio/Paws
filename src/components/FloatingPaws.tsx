import { FaPaw } from "react-icons/fa";

interface FloatingPawsProps {
  variant?: "hero" | "band" | "photo";
  tone?: "warm" | "light";
}

const PawIcon = ({
  className,
  size,
  tone = "warm",
}: {
  className: string;
  size: number;
  tone?: "warm" | "light";
}) => (
  <FaPaw
    className={`absolute drop-shadow-sm ${tone === "light" ? "text-cream-50/70" : "text-clay-300/50"} ${className}`}
    size={size}
    aria-hidden="true"
  />
);

export default function FloatingPaws({ variant = "hero", tone = "warm" }: FloatingPawsProps) {
  if (variant === "band") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PawIcon className="top-4 left-[8%] animate-float" size={22} tone={tone} />
        <PawIcon className="top-10 left-[28%] animate-float-slow" size={16} tone={tone} />
        <PawIcon className="bottom-6 left-[52%] animate-float" size={20} tone={tone} />
        <PawIcon className="top-8 right-[16%] animate-float-slow" size={18} tone={tone} />
        <PawIcon className="bottom-4 right-[6%] animate-float" size={24} tone={tone} />
      </div>
    );
  }

  if (variant === "photo") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PawIcon className="top-[15%] left-[10%] animate-float" size={30} tone={tone} />
        <PawIcon className="top-[65%] left-[6%] animate-float-slow" size={20} tone={tone} />
        <PawIcon className="top-[20%] right-[8%] animate-float-slow" size={36} tone={tone} />
        <PawIcon className="top-[70%] right-[16%] animate-float" size={22} tone={tone} />
        <PawIcon className="bottom-[6%] left-[42%] animate-float" size={18} tone={tone} />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-clay-200/50 blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -right-16 h-64 w-64 rounded-full bg-sage-200/60 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-clay-100/60 blur-3xl animate-float-slow" />
      <PawIcon className="top-[15%] left-[12%] animate-float" size={34} />
      <PawIcon className="top-[60%] left-[6%] animate-float-slow" size={22} />
      <PawIcon className="top-[22%] right-[10%] animate-float-slow" size={40} />
      <PawIcon className="top-[68%] right-[18%] animate-float" size={26} />
      <PawIcon className="bottom-[8%] left-[40%] animate-float" size={20} />
    </div>
  );
}
