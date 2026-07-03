import { FaPaw, FaHome } from "react-icons/fa";
import ClayButton from "../components/ClayButton";
import FloatingPaws from "../components/FloatingPaws";
import Reveal from "../components/Reveal";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <FloatingPaws />
      <Reveal className="relative text-center">
        <div className="clay-clay mx-auto flex h-24 w-24 items-center justify-center rounded-full text-4xl text-white animate-wag">
          <FaPaw />
        </div>
        <h1 className="mt-8 text-6xl font-semibold text-ink-800">404</h1>
        <p className="mt-4 text-lg text-ink-600/80">
          Looks like this page ran off to chase a squirrel.
        </p>
        <div className="mt-8">
          <ClayButton to="/" variant="solid" icon={<FaHome size={13} />}>
            Back Home
          </ClayButton>
        </div>
      </Reveal>
    </section>
  );
}
