import { motion } from "framer-motion";
import { FaPaw, FaBone, FaHeart, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import type { ComponentType } from "react";
import ClayButton from "../components/ClayButton";
import FloatingPaws from "../components/FloatingPaws";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Accordion from "../components/Accordion";
import { services, faqs } from "../data/content";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  paw: FaPaw,
  bone: FaBone,
  heart: FaHeart,
};

export default function Services() {
  return (
    <div>
      <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48">
        <FloatingPaws variant="band" />
        <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-8">
          <Reveal>
            <span className="clay inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-clay-600">
              Services
            </span>
            <h1 className="mt-6 text-4xl font-semibold text-ink-800 sm:text-5xl">
              Training programs for every stage
            </h1>
            <p className="mt-5 text-lg text-ink-600/80">
              Whether you're bringing home a brand-new puppy, polishing
              everyday obedience, or working through a behavioural challenge,
              there's a program built around your dog.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-24 sm:px-8">
        <div className="flex flex-col gap-20">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? FaPaw;
            const reversed = i % 2 === 1;
            return (
              <motion.div
                id={service.slug}
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="scroll-mt-32"
              >
                <div className="clay grid gap-10 p-8 sm:p-12 lg:grid-cols-5 lg:items-center">
                  <div className={`lg:col-span-3 ${reversed ? "lg:order-2" : ""}`}>
                    <div className="clay-clay inline-flex h-16 w-16 items-center justify-center rounded-2xl text-2xl text-white">
                      <Icon />
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-semibold text-ink-800 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-ink-600/85">{service.description}</p>
                    <p className="mt-4 text-sm font-semibold text-sage-600">
                      Ideal for: <span className="font-normal text-ink-600/80">{service.idealFor}</span>
                    </p>
                    <div className="mt-7">
                      <ClayButton to="/contact" variant="solid" icon={<FaArrowRight size={13} />}>
                        Enquire About This
                      </ClayButton>
                    </div>
                  </div>
                  <div className={`flex flex-col gap-5 lg:col-span-2 ${reversed ? "lg:order-1" : ""}`}>
                    <div className="h-44 overflow-hidden rounded-[1.4rem] shadow-inner">
                      <img
                        src={service.image}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="clay-inset flex flex-col gap-4 p-6">
                      <p className="font-display font-semibold text-ink-800">
                        What's included
                      </p>
                      {service.includes.map((item) => (
                        <div key={item} className="flex items-start gap-3">
                          <FaCheckCircle className="mt-1 shrink-0 text-sage-500" />
                          <span className="text-sm text-ink-600/85">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-cream-200/60" />
        <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions"
          />
          <div className="mt-12">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
