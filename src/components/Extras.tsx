import { content } from "../data/love";
import PrizeWheel from "./PrizeWheel";
import ScratchCard from "./ScratchCard";
import SectionTitle from "./SectionTitle";

export default function Extras() {
  const { extras } = content;

  return (
    <section id="play" className="relative py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="little extras"
          title="A couple of things to play with"
          subtitle="Scratch the card. Spin the wheel. No wrong answers, only us."
        />

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
          <div>
            <h3 className="mb-5 text-center font-serif text-2xl text-ink">
              A secret under the surface
            </h3>
            <ScratchCard
              cover={extras.scratch.cover}
              message={extras.scratch.message}
            />
          </div>

          <div>
            <h3 className="mb-5 text-center font-serif text-2xl text-ink">
              For indecisive evenings
            </h3>
            <PrizeWheel
              title={extras.wheel.title}
              items={extras.wheel.items}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
