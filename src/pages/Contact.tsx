import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import FloatingPaws from "../components/FloatingPaws";
import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";
import { business } from "../data/content";
import { asset } from "../lib/asset";

const infoItems = [
  { icon: FaMapMarkerAlt, label: "Location", value: business.location },
  { icon: FaPhoneAlt, label: "Phone", value: business.phone },
  { icon: FaEnvelope, label: "Email", value: business.email },
  { icon: FaClock, label: "Hours", value: business.hours },
];

export default function Contact() {
  return (
    <div>
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48">
        <div className="absolute inset-0">
          <img
            src={asset("images/dogs/puppy-cavalier-armchair.jpg")}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream-50/40 via-cream-100/80 to-cream-100" />
        </div>
        <FloatingPaws variant="band" />
        <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
          <div className="glass px-6 py-10 text-center sm:px-14 sm:py-12">
            <Reveal>
              <span className="clay inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-clay-600">
                Get In Touch
              </span>
              <h1 className="mt-6 text-4xl font-semibold text-ink-800 sm:text-5xl">
                Let's talk about your dog
              </h1>
              <p className="mt-5 text-lg text-ink-600/80">
                Send a message with a bit about your dog and what you're hoping
                to achieve — a reply usually lands within one business day.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-5 lg:col-span-2">
            {infoItems.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="clay flex items-center gap-4 p-6">
                  <div className="clay-sage flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-600/70">{item.label}</p>
                    <p className="font-display font-semibold text-ink-800">{item.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="clay overflow-hidden p-2">
              <iframe
                title="Maryborough, Victoria map"
                src="https://www.google.com/maps?q=Maryborough,+Victoria,+Australia&output=embed"
                className="h-64 w-full rounded-[1.4rem] grayscale-[15%]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
