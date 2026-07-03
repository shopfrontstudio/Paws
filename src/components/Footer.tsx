import { Link } from "react-router-dom";
import { FaPaw, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaInstagram, FaFacebookF } from "react-icons/fa";
import { business } from "../data/content";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-cream-200/70 pt-20 pb-10">
      <div
        className="absolute inset-x-0 -top-1 h-16"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 100%, transparent 65%, transparent 65%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="clay grid gap-10 p-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="clay-clay flex h-10 w-10 items-center justify-center rounded-full text-lg text-white">
                <FaPaw />
              </span>
              <span className="font-display text-lg font-semibold text-ink-800">
                {business.name}
              </span>
            </Link>
            <p className="mt-4 text-sm text-ink-600/80">
              Calm, confident, reliable dogs — built on patience, skill, and
              genuine understanding.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={business.facebook}
                target="_blank"
                rel="noreferrer"
                className="clay flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition-transform hover:-translate-y-1"
                aria-label="Facebook"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                className="clay flex h-10 w-10 items-center justify-center rounded-full text-ink-700 transition-transform hover:-translate-y-1"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-ink-800">Quick Links</h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ink-600/80 transition-colors hover:text-clay-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-ink-800">Services</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-ink-600/80">
              <li>Private Training Sessions</li>
              <li>Puppy Training</li>
              <li>Behaviour Consultations</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-ink-800">Get In Touch</h4>
            <ul className="mt-4 flex flex-col gap-3 text-ink-600/80">
              <li className="flex items-center gap-2.5">
                <FaMapMarkerAlt className="shrink-0 text-clay-500" /> {business.location}
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="shrink-0 text-clay-500" /> {business.phone}
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="shrink-0 text-clay-500" /> {business.email}
              </li>
              <li className="flex items-center gap-2.5">
                <FaClock className="shrink-0 text-clay-500" /> {business.hours}
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-ink-600/60">
          &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
