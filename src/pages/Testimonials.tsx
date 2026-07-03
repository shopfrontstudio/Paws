import { FaQuoteLeft } from "react-icons/fa";
import ClayButton from "../components/ClayButton";
import FloatingPaws from "../components/FloatingPaws";
import Reveal from "../components/Reveal";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/content";
import { asset } from "../lib/asset";

export default function Testimonials() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 h-[1400px] overflow-hidden sm:h-[1300px]">
        <img
          src={asset("images/dogs/puppy-golden-towel.jpg")}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100/75 via-cream-100/88 to-cream-100" />
      </div>

      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <FloatingPaws variant="band" tone="light" />
        <div className="relative mx-auto max-w-3xl px-6 sm:px-8">
          <div className="glass px-6 py-10 text-center sm:px-14 sm:py-12">
            <Reveal>
              <span className="clay inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-clay-600">
                <FaQuoteLeft size={12} /> Happy Tails
              </span>
              <h1 className="mt-6 text-4xl font-semibold text-ink-800 sm:text-5xl">
                Stories from dogs &amp; their people
              </h1>
              <p className="mt-5 text-lg text-ink-600/80">
                A few of the households that have gone from chaos to calm.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 sm:px-8">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {[...testimonials, ...testimonials.slice(0, 2)].map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} testimonial={t} index={i} variant="glass" />
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <div className="clay-clay mx-auto max-w-2xl rounded-[2rem] px-10 py-12 text-white">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Ready to write your own success story?
            </h2>
            <p className="mt-3 text-white/90">
              Every calm, confident dog started with a single message.
            </p>
            <div className="mt-7">
              <ClayButton to="/contact" variant="soft">
                Get In Touch
              </ClayButton>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
