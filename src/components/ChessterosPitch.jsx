import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { APP_URL, FIGURES, PAGES, PITCH } from "../constants/chessteros";
import { useMediaQuery, useReducedMotion } from "../hooks/useReducedMotion";
import { CTAButton } from "./CTA";
import { Title } from "./Reveal";

const img = (name) =>
  `${import.meta.env.BASE_URL}images/chessteros/${name}.webp`;

const PlayLink = () => (
  <a
    href={APP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="pitch-play"
  >
    Play Chessteros
  </a>
);

const Actions = () => (
  <div className="flex flex-wrap items-center gap-4">
    <PlayLink />
    <CTAButton
      to="/contact?need=workshop"
      label="Bring it to your school"
      size="lg"
    />
  </div>
);

const Figures = () => (
  <ul className="pitch-figures" aria-label="The leaders of the five houses">
    {FIGURES.map((f, i) => (
      <li key={f.id} style={{ "--i": i }}>
        <img src={img(f.id)} alt={f.name} draggable={false} />
      </li>
    ))}
  </ul>
);

const CastPiece = () => (
  <img
    src={img("cast")}
    alt="A hand holding a cast chess piece"
    className="pitch-cast"
    draggable={false}
  />
);

const Facts = ({ page }) => (
  <dl className="pitch-facts">
    <div>
      <dt>What it is for</dt>
      <dd>{page.for}</dd>
    </div>
    <div>
      <dt>Today</dt>
      <dd>{page.state}</dd>
    </div>
  </dl>
);

// The app's screen. While `live`, its pictures take turns.
const Screen = ({ page, live }) => {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (!live || page.shots.length < 2) return undefined;
    const id = setInterval(() => setTurn((t) => t + 1), 3400);
    return () => {
      clearInterval(id);
      setTurn(0);
    };
  }, [live, page]);
  const shown = turn % page.shots.length;
  const last = turn ? (turn - 1) % page.shots.length : -1;
  return (
    <div className="pitch-screen">
      {page.shots.map((shot, i) => (
        <img
          key={shot}
          src={img(shot)}
          alt={i === 0 ? `The ${page.name} page of the Chessteros app` : ""}
          className={i === shown ? "is-shown" : i === last ? "is-last" : ""}
          draggable={false}
        />
      ))}
    </div>
  );
};

const Pops = ({ page }) =>
  page.pop.map((name, i) => (
    <img
      key={name}
      src={img(name)}
      alt=""
      className={`pitch-pop pitch-pop-${name} ${i ? "is-second" : ""}`}
      draggable={false}
    />
  ));

// React 18 passes `inert` through only as a string.
const off = (hidden) => (hidden ? "" : undefined);

// How much scrolling each beat takes, in screens: the door, the opening, one
// beat per page, the ending.
const BEATS = [1.1, 0.9, ...PAGES.map(() => 0.9), 0.7];
const TOTAL = BEATS.reduce((a, b) => a + b, 0);
const START = BEATS.map((_, i) => BEATS.slice(0, i).reduce((a, b) => a + b, 0));
const FIRST_PAGE = 2;
const END = BEATS.length - 1;

// Wide screens: the stage stays put while the scroll opens the door, walks the
// visitor in and turns the pages.
function Stage() {
  const section = useRef(null);
  const stage = useRef(null);
  const [beat, setBeat] = useState(0);

  const layout = useCallback(() => {
    const el = section.current;
    if (!el) return;
    const vh = window.innerHeight;
    const at = Math.max(0, -el.getBoundingClientRect().top / vh);
    stage.current.style.setProperty(
      "--open",
      Math.min(1, at / (BEATS[0] * 0.95)).toFixed(4),
    );
    let i = END;
    while (i > 0 && at < START[i]) i -= 1;
    setBeat(i);
  }, []);

  useLayoutEffect(() => {
    layout();
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [layout]);

  const goTo = (i) => {
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (START[i] + BEATS[i] * 0.4) * window.innerHeight,
      behavior: "smooth",
    });
  };

  const state = (i) =>
    i === beat ? "is-on" : i < beat ? "is-past" : "is-next";

  return (
    <section
      ref={section}
      id="chessteros"
      aria-label="Chessteros"
      style={{ height: `${(TOTAL + 1) * 100}vh` }}
    >
      <div ref={stage} className={`pitch-stage ${beat > 1 ? "is-inside" : ""}`}>
        <h2 className={`pitch-invite glow-text ${state(0)}`}>{PITCH.door}</h2>
        <div className="pitch-world">
          <img src={img("valley")} alt="" className="pitch-valley" />
          <div className={`pitch-opening ${state(1)}`} inert={off(beat !== 1)}>
            <p className="pitch-name">{PITCH.title}</p>
            <p className="pitch-lead">{PITCH.lead}</p>
            <p className="pitch-text">{PITCH.text}</p>
            <Figures />
          </div>
          {PAGES.map((page, i) => (
            <article
              key={page.id}
              className={`pitch-page ${state(FIRST_PAGE + i)}`}
              inert={off(beat !== FIRST_PAGE + i)}
            >
              <div className="pitch-words">
                <h3>{page.name}</h3>
                <p className="pitch-line">{page.title}</p>
                <p>{page.text}</p>
                <Facts page={page} />
              </div>
              <div className="pitch-show">
                <Screen page={page} live={beat === FIRST_PAGE + i} />
                <Pops page={page} />
              </div>
            </article>
          ))}
          <div
            className={`pitch-ending ${state(END)}`}
            inert={off(beat !== END)}
          >
            <div>
              <h3>{PITCH.endTitle}</h3>
              <p className="pitch-text">{PITCH.endText}</p>
              <Actions />
            </div>
            <CastPiece />
          </div>
        </div>
        <div className="pitch-door" aria-hidden="true">
          <div>
            <span />
            <span />
          </div>
        </div>
        <nav
          aria-label="Pages of the Chessteros app"
          className={`pitch-menu ${beat > 0 ? "is-on" : ""}`}
          inert={off(beat === 0)}
        >
          {PAGES.map((page, i) => {
            const on = beat === FIRST_PAGE + i;
            return (
              <button
                key={page.id}
                type="button"
                aria-label={`${page.name}: ${page.title}`}
                aria-current={on || undefined}
                onClick={() => goTo(FIRST_PAGE + i)}
              >
                <img
                  src={img(`pad-${page.id}${on ? "-on" : ""}`)}
                  alt=""
                  draggable={false}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

// Phones and reduced motion: the same presentation, one part under another.
const Stack = () => (
  <section id="chessteros" aria-label="Chessteros" className="pitch-stack">
    <div className="pitch-stack-top">
      <img src={img("valley")} alt="" className="pitch-valley" />
      <h2 className="pitch-name">{PITCH.title}</h2>
      <p className="pitch-lead">{PITCH.lead}</p>
      <Figures />
    </div>
    <div className="page-x">
      <p className="text-lg leading-relaxed">{PITCH.text}</p>
      <div className="mt-6">
        <PlayLink />
      </div>
      {PAGES.map((page) => (
        <article key={page.id} className="mt-16">
          <div className="flex items-center gap-4">
            <img src={img(`pad-${page.id}-on`)} alt="" className="w-20" />
            <div>
              <Title
                as="h3"
                className="text-3xl font-bold text-[#ffdf94] sm:text-5xl"
              >
                {page.name}
              </Title>
              <p className="font-semibold sm:text-xl">{page.title}</p>
            </div>
          </div>
          <ul className="pitch-swipe" aria-label={`Pictures of ${page.name}`}>
            {page.shots.map((shot) => (
              <li key={shot}>
                <img
                  src={img(shot)}
                  alt={`The ${page.name} page of the Chessteros app`}
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl leading-relaxed">{page.text}</p>
          <Facts page={page} />
        </article>
      ))}
      <div className="mt-20 max-w-2xl">
        <Title as="h3" className="text-3xl font-bold sm:text-5xl">
          {PITCH.endTitle}
        </Title>
        <p className="mb-6 mt-4 text-lg leading-relaxed">{PITCH.endText}</p>
        <CastPiece />
        <Actions />
      </div>
    </div>
  </section>
);

/** Chessteros, presented like a pitch: what it is, what each page is for, and
    where to try it. */
const ChessterosPitch = () => {
  const roomy = useMediaQuery("(min-width: 1000px) and (min-height: 600px)");
  const reduced = useReducedMotion();
  return roomy && !reduced ? <Stage /> : <Stack />;
};

export default ChessterosPitch;
