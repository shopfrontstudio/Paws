import { FaPaw, FaArrowRight, FaMedal } from "react-icons/fa";
import ClayButton from "../components/ClayButton";
import FloatingPaws from "../components/FloatingPaws";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import CredentialBadge from "../components/CredentialBadge";
import { credentials, values } from "../data/content";
import { asset } from "../lib/asset";

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
        <FloatingPaws />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="clay inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-clay-600">
              <FaPaw /> Meet Your Trainer
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-ink-800 sm:text-5xl">
              Sharon Hall
            </h1>
            <p className="mt-5 text-lg text-ink-600/85">
              A former Equine Veterinary Nurse, registered Cavalier King
              Charles Spaniel breeder, and certified dog trainer, Sharon
              brings a whole-animal approach to every session — reading
              behaviour, motivation, and body language before ever reaching
              for a training tool.
            </p>
            <p className="mt-4 text-lg text-ink-600/85">
              Years of hands-on breeding, veterinary nursing, and active NADAC
              agility competition have shaped a training philosophy built on
              three things: patience, skill, and genuine understanding of
              what makes each dog tick.
            </p>
            <div className="mt-8">
              <ClayButton to="/contact" variant="solid" icon={<FaArrowRight size={13} />}>
                Book a Consultation
              </ClayButton>
            </div>
          </Reveal>

          <Reveal delay={0.15} direction="right">
            <div className="clay relative flex aspect-square items-center justify-center overflow-hidden p-4">
              <img
                src={asset("images/dogs/about-cavalier-portrait.jpg")}
                alt="A Cavalier King Charles Spaniel"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
              <div className="clay-sage absolute -bottom-6 -left-6 flex h-24 w-24 items-center justify-center rounded-full text-4xl text-white animate-float">
                <FaMedal />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Credentials & Experience"
          title="Backed by real expertise"
          description="Formal certification paired with genuine, hands-on animal experience — not just a weekend course."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {credentials.map((c, i) => (
            <CredentialBadge key={c.title} title={c.title} detail={c.detail} index={i} />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <img
          src={asset("images/dogs/agility-collie-leap.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-cream-100/85" />
        <FloatingPaws variant="band" />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8">
          <div className="glass px-6 py-10 text-center sm:px-14 sm:py-14">
            <SectionHeading
              title="A training philosophy in three words"
            />
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {values.map((v) => (
                <Reveal key={v.title}>
                  <h3 className="font-display text-2xl font-semibold text-clay-600">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-ink-600/80">{v.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
