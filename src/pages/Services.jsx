import { useState } from "react";

import AudiencePicker from "../components/AudiencePicker";
import { CTAButton } from "../components/CTA";
import Doors from "../components/Doors";
import { Title, Wipe } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import { AUDIENCES, SERVICES, VISION_ENGINEERING } from "../constants/studio";
import { useAudience } from "../hooks/useAudience";

const doorFor = (audience) =>
  AUDIENCES.find((a) => a.id === audience)?.door ?? SERVICES[0].id;

const Services = () => {
  const [audience, setAudience] = useAudience();
  const [door, setDoor] = useState(() => doorFor(audience));

  return (
    <SpacePage title="Services">
      <div className="page-x">
        <Title
          as="h1"
          className="text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.08]"
        >
          Five doors. Vision first.
        </Title>
        <div className="mt-6">
          <AudiencePicker
            label="Open the right door for"
            value={audience}
            onChange={(id) => {
              setAudience(id);
              setDoor(doorFor(id));
            }}
          />
        </div>
        <div className="mt-12">
          <Doors active={door} onChange={setDoor} />
        </div>
      </div>

      <section className="page-x mt-28 sm:mt-40">
        <Title className="max-w-[18ch] text-3xl font-bold leading-tight sm:text-5xl">
          What is Vision Engineering?
        </Title>
        <Wipe className="mt-8 md:ml-[34%]">
          <p className="max-w-2xl text-lg leading-relaxed text-white/[0.85] sm:text-xl">
            {VISION_ENGINEERING}
          </p>
          <div className="mt-8">
            <CTAButton
              to="/contact?need=design"
              label="Book a Vision Session"
              size="lg"
            />
          </div>
        </Wipe>
      </section>
    </SpacePage>
  );
};

export default Services;
