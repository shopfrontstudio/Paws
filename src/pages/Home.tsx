import { motion } from "framer-motion";
import { FaPaw, FaArrowRight, FaBone, FaHeart } from "react-icons/fa";
import ClayButton from "../components/ClayButton";
import FloatingPaws from "../components/FloatingPaws";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ValueCard from "../components/ValueCard";
import ProcessStep from "../components/ProcessStep";
import TestimonialCard from "../components/TestimonialCard";
import { services, values, process, testimonials, business } from "../data/content";
import { asset } from "../lib/asset";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-28 sm:pt-48 sm:pb-36">
        <div className="absolute inset-0">
          <img
            src={asset("images/dogs/hero-cavalier-beach.jpg")}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream-50/30 via-cream-100/70 to-cream-100" />
        </div>
        <FloatingPaws variant="photo" />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8">
          <div className="glass mx-auto max-w-3xl px-6 py-10 text-center sm:px-14 sm:py-14">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="clay inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-clay-600"
            >
              <FaPaw /> {business.location}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-4xl font-semibold leading-[1.1] text-ink-800 sm:text-6xl"
            >
              Calm, confident,
              <br />
              <span className="text-clay-500">reliable dogs</span> start here.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-lg text-ink-600/80"
            >
              Personalised, in-home dog training built on patience, skill, and
              genuine understanding — from your puppy's very first weeks
              through to lifelong good behaviour.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <ClayButton to="/contact" variant="solid" icon={<FaArrowRight size={14} />}>
                Book a Session
              </ClayButton>
              <ClayButton to="/services" variant="soft">
                Explore Services
              </ClayButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <SectionHeading
          eyebrow="What I Offer"
          title="Training built around your dog"
          description="Three focused programs covering every stage — from a brand-new puppy to a dog that needs a little extra behavioural support."
        />
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-cream-200/60" />
        <FloatingPaws variant="band" />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why Paws B Present"
            title="Training led by patience, skill, and understanding"
            description="A veterinary nursing background and hands-on breeding and competition experience shape a whole-dog approach to every session."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-3">
            {values.map((value, i) => (
              <ValueCard key={value.title} title={value.title} detail={value.detail} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="A simple, personal process"
          description="No cookie-cutter packages — every plan starts with getting to know your dog."
        />
        <div className="mt-16 flex flex-col gap-14 md:flex-row md:gap-6">
          {process.map((p, i) => (
            <ProcessStep
              key={p.step}
              step={p.step}
              title={p.title}
              detail={p.detail}
              index={i}
              isLast={i === process.length - 1}
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-cream-200/60" />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Happy Tails"
            title="What dog owners are saying"
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i} />
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <ClayButton to="/testimonials" variant="ghost">
              Read more stories
            </ClayButton>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src={asset("images/dogs/puppy-sleepy.jpg")}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-clay-700/80 via-ink-800/70 to-clay-600/75" />
            <div className="glass-dark relative overflow-hidden rounded-[2rem] px-8 py-16 text-center text-white sm:px-16">
              <FaBone className="absolute -top-6 -left-4 text-8xl text-white/10" />
              <FaHeart className="absolute -bottom-8 -right-6 text-9xl text-white/10" />
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Ready for a calmer, happier dog?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-white/90">
                Get in touch today and let's build a training plan that fits
                your dog, your home, and your life.
              </p>
              <div className="mt-8">
                <ClayButton to="/contact" variant="soft" icon={<FaArrowRight size={14} />}>
                  Get In Touch Today
                </ClayButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
