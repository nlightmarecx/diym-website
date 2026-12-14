import { useEffect, useRef, useState } from "react";

import { CTAButton } from "../components/CTA";
import { Title, Wipe } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import VideoDialog from "../components/VideoDialog";
import { LINKEDIN_URL } from "../constants";
import {
  CERTIFICATIONS,
  MILESTONES,
  PROJECTS,
  PROMISE,
  STEPS,
  VISION_ENGINEERING,
  WORKSHOP,
} from "../constants/studio";

const HELLO = PROJECTS.find((p) => p.id === "mold-frame");

// A glowing line that draws itself through the five steps with the scroll.
// Each step lights up when the line reaches it.
const Steps = () => {
  const ref = useRef(null);
  const [reached, setReached] = useState(-1);
  useEffect(() => {
    const onScroll = () => {
      const box = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts as the list enters, done when it has passed mid-screen.
      const p = Math.min(
        1,
        Math.max(0, (vh * 0.82 - box.top) / (box.height * 0.6 + vh * 0.28)),
      );
      ref.current.style.setProperty("--p", p);
      setReached(
        box.top < vh * 0.82 ? Math.floor(p * (STEPS.length - 1) + 0.04) : -1,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <ol ref={ref} className="steps">
      {STEPS.map((step, i) => (
        <li key={step.name} className={i <= reached ? "on" : ""}>
          <h3 className="text-xl font-semibold lg:text-2xl">{step.name}</h3>
          <p className="mt-1 text-white/80">{step.text}</p>
        </li>
      ))}
    </ol>
  );
};

const Studio = () => {
  const [video, setVideo] = useState(false);
  return (
    <SpacePage title="Studio">
      {/* ---- The studio ---- */}
      <div className="page-x grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
        <div>
          <Title
            as="h1"
            className="text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.08]"
          >
            Aloha, we’re Door Inside Your Brain Studio
          </Title>
          <Wipe className="mt-7" delay={350}>
            <p className="max-w-xl text-lg leading-relaxed text-white/[0.85] sm:text-xl">
              A design and vision studio in Tbilisi. We find the vision, design
              it, then build it: on screen, in resin and plaster, in fabric or
              in a classroom.
            </p>
          </Wipe>
        </div>
        <button
          type="button"
          onClick={() => setVideo(true)}
          className="hello-door mx-auto"
          aria-label="Say hi back. Plays a short video from the workshop"
        >
          <span>
            <img
              src={`${import.meta.env.BASE_URL}${HELLO.poster}`}
              alt=""
            />
          </span>
          <span className="mt-4 inline-block font-semibold text-cyan-300 underline underline-offset-4">
            Say hi back
          </span>
        </button>
      </div>

      <section className="page-x mt-32 sm:mt-44">
        <Title className="max-w-[24ch] text-3xl font-semibold leading-snug sm:text-5xl sm:leading-tight">
          {PROMISE.lead}
        </Title>
        <Title className="mt-4 text-3xl font-semibold text-cyan-300 sm:text-5xl">
          {PROMISE.close}
        </Title>
        <Wipe className="mt-10 md:ml-[34%]">
          <p className="max-w-2xl text-lg leading-relaxed text-white/[0.85]">
            {VISION_ENGINEERING}
          </p>
        </Wipe>
      </section>

      <section className="page-x mt-32 sm:mt-44">
        <Title className="text-3xl font-bold sm:text-5xl">How we work</Title>
        <Steps />
      </section>

      <section className="page-x mt-32 grid gap-x-16 gap-y-10 sm:mt-44 md:grid-cols-2">
        <div>
          <Title className="text-3xl font-bold sm:text-5xl">The workshop</Title>
          <Wipe className="mt-6">
            <p className="max-w-md text-lg leading-relaxed text-white/[0.85]">
              We print in translucent resin, make molds from the prints and cast
              in plaster or epoxy. All of it happens in-house.
            </p>
          </Wipe>
        </div>
        <div>
          <ul className="flex items-end gap-5 sm:gap-8">
            {WORKSHOP.colors.map((c) => (
              <li key={c.name} className="flex-1 text-sm text-white/80">
                <span
                  className="resin"
                  style={{ "--resin": c.value }}
                  aria-hidden="true"
                />
                {c.name}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-white/70">Printer</dt>
              <dd className="font-medium">{WORKSHOP.printer}</dd>
            </div>
            <div>
              <dt className="text-sm text-white/70">Largest single print</dt>
              <dd className="font-medium">{WORKSHOP.volume}</dd>
            </div>
            <div>
              <dt className="text-sm text-white/70">Resin</dt>
              <dd className="font-medium">{WORKSHOP.resin}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="page-x mt-32 sm:mt-44">
        <Title className="text-3xl font-bold sm:text-5xl">Milestones</Title>
        <ul className="mt-8 space-y-6">
          {MILESTONES.map((m) => (
            <li
              key={m.year}
              className="flex flex-wrap items-baseline gap-x-8 gap-y-1"
            >
              <span className="text-5xl font-bold text-cyan-300 sm:text-7xl">
                {m.year}
              </span>
              <span className="text-lg sm:text-2xl">{m.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- The founder, second ---- */}
      <section className="page-x mt-32 grid gap-x-16 gap-y-10 sm:mt-44 md:grid-cols-2">
        <div>
          <Title className="text-3xl font-bold sm:text-5xl">
            Luka Bagdavadze, founder
          </Title>
          <Wipe className="mt-6">
            <p className="max-w-xl text-lg leading-relaxed text-white/[0.85]">
              Luka started DIYB to keep the idea, the design and the making
              under one roof, and works on all of it: modelling and casting the
              pieces, writing the proposals, building the websites and teaching
              children to cast their own chess sets.
            </p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block py-2 font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-100"
            >
              Luka on LinkedIn
            </a>
          </Wipe>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-cyan-300">
            Certifications
          </h3>
          <ul className="mt-3 space-y-3">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name}>
                <span className="font-medium">{c.name}</span>{" "}
                <span className="text-white/70">{c.by}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="page-x mt-32 flex flex-wrap items-center gap-x-10 gap-y-6">
        <Title className="text-3xl font-bold sm:text-5xl">
          Whose vision is next?
        </Title>
        <CTAButton to="/contact" label="Tell us yours" size="lg" />
      </div>

      {video && <VideoDialog project={HELLO} onClose={() => setVideo(false)} />}
    </SpacePage>
  );
};

export default Studio;
