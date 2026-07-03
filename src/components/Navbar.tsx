import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaPaw, FaBars, FaTimes } from "react-icons/fa";
import ClayButton from "./ClayButton";
import { business } from "../data/content";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        animate={{
          marginTop: scrolled ? 12 : 0,
          borderRadius: scrolled ? 28 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-colors duration-300 sm:px-8 ${
          scrolled ? "clay mx-4 sm:mx-auto" : "bg-transparent"
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="clay-clay flex h-10 w-10 items-center justify-center rounded-full text-lg text-white animate-wag">
            <FaPaw />
          </span>
          <span className="font-display text-lg font-semibold text-ink-800">
            {business.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative font-medium transition-colors ${
                  isActive ? "text-clay-600" : "text-ink-700/80 hover:text-clay-600"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <ClayButton to="/contact" variant="solid" className="!px-6 !py-2.5 text-sm">
            Book a Session
          </ClayButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="clay flex h-11 w-11 items-center justify-center rounded-full text-ink-700 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="clay mx-4 mt-3 flex flex-col gap-1 p-4 md:hidden"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 font-medium ${
                    isActive ? "clay-inset text-clay-600" : "text-ink-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <ClayButton to="/contact" variant="solid" className="mt-2" onClick={() => setOpen(false)}>
              Book a Session
            </ClayButton>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
