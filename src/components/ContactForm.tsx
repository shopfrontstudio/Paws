import { useState } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPaw, FaCheckCircle } from "react-icons/fa";
import ClayButton from "./ClayButton";

const inputClasses =
  "clay-inset w-full bg-transparent px-5 py-3.5 text-ink-700 placeholder:text-ink-500/50 outline-none focus:shadow-[inset_6px_6px_14px_rgba(120,78,45,0.28),inset_-6px_-6px_14px_rgba(255,255,255,0.5),0_0_0_3px_var(--color-clay-300)] transition-shadow";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // Front-end demo only — wire this up to a real form backend
    // (e.g. Formspree, Netlify Forms, EmailJS) before going live.
    setTimeout(() => setStatus("sent"), 900);
  }

  return (
    <div className="clay relative overflow-hidden p-8 sm:p-10">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex flex-col items-center justify-center py-10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 15 }}
              className="clay-sage flex h-20 w-20 items-center justify-center rounded-full text-4xl text-white"
            >
              <FaCheckCircle />
            </motion.div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink-800">
              Message sent!
            </h3>
            <p className="mt-2 max-w-sm text-ink-600/80">
              Thanks for reaching out — expect a reply within one business day
              to chat about you and your dog.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink-700">
                  Your name
                </label>
                <input required type="text" placeholder="Jane Smith" className={inputClasses} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink-700">
                  Dog's name
                </label>
                <input type="text" placeholder="Bella" className={inputClasses} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink-700">
                  Email
                </label>
                <input required type="email" placeholder="jane@email.com" className={inputClasses} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink-700">
                  Phone
                </label>
                <input type="tel" placeholder="04XX XXX XXX" className={inputClasses} />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink-700">
                What would you like help with?
              </label>
              <select required defaultValue="" className={inputClasses}>
                <option value="" disabled>
                  Choose a service
                </option>
                <option>Private Training Sessions</option>
                <option>Puppy Training</option>
                <option>Behaviour Consultation</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink-700">
                Tell us a bit more
              </label>
              <textarea
                required
                rows={5}
                placeholder="A little about your dog and what you're hoping to work on..."
                className={`${inputClasses} resize-none`}
              />
            </div>
            <ClayButton
              type="submit"
              variant="solid"
              className="mt-2 w-full sm:w-fit"
              icon={<FaPaw />}
            >
              {status === "submitting" ? "Sending..." : "Send message"}
            </ClayButton>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
