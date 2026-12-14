import { useEffect, useRef, useState } from "react";
import {
  GiCauldron,
  GiDiceTwentyFacesTwenty,
  GiProcessor,
  GiQuillInk,
  GiThirdEye,
} from "react-icons/gi";
import { Link } from "react-router-dom";

import { SERVICES } from "../constants/studio";

const ICONS = {
  vision: GiThirdEye,
  consulting: GiQuillInk,
  making: GiCauldron,
  engineering: GiProcessor,
  education: GiDiceTwentyFacesTwenty,
};

// What is behind a door.
const Behind = ({ service, index }) => (
  <div
    className="door-content"
    style={{
      "--from": `${((index + 0.5) / SERVICES.length) * 100}%`,
      "--door": service.color,
    }}
  >
    <p className="max-w-3xl text-2xl font-medium leading-snug sm:text-3xl">
      {service.lead}
    </p>
    <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-3">
      <div>
        <h3 className="font-semibold text-[color:var(--door)]">What we make</h3>
        <ul className="mt-2 space-y-1.5 text-white/[0.85]">
          {service.inside.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold text-[color:var(--door)]">Proof</h3>
        <p className="mt-2 text-white/[0.85]">{service.proof}</p>
        <Link
          to="/projects"
          className="mt-2 inline-block py-2 text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
        >
          See projects
        </Link>
      </div>
      <div>
        <h3 className="font-semibold text-[color:var(--door)]">
          Start small: {service.start}
        </h3>
        <p className="mt-2 text-white/[0.85]">{service.startText}</p>
        <Link
          to={`/contact?need=${service.need}`}
          className="mt-2 inline-block py-2 text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
        >
          Ask about this
        </Link>
      </div>
    </div>
  </div>
);

/**
 * The five service doors. Resting the pointer on a door, tapping it or
 * pressing Enter swings it open and its content slides out from behind it.
 * Wide screens show a row of doors with the content underneath; phones show
 * one door per row with its content right below.
 */
const Doors = ({ active, onChange }) => {
  const timer = useRef(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    // Let the doors stand closed for a beat, then the first one opens.
    const id = setTimeout(() => setLit(true), 500);
    return () => {
      clearTimeout(id);
      clearTimeout(timer.current);
    };
  }, []);

  const hover = (id) => (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onChange(id), 220);
  };

  const index = SERVICES.findIndex((s) => s.id === active);

  return (
    <div>
      <ol className="doors">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[service.id];
          const open = lit && service.id === active;
          return (
            <li
              key={service.id}
              className={`door ${open ? "is-open" : ""} ${i === 0 ? "is-first" : ""}`}
              style={{ "--door": service.color }}
            >
              <button
                type="button"
                aria-expanded={service.id === active}
                onClick={() => {
                  clearTimeout(timer.current);
                  onChange(service.id);
                }}
                onPointerEnter={hover(service.id)}
                onPointerLeave={() => clearTimeout(timer.current)}
              >
                <span className="door-frame" aria-hidden="true">
                  <span className="door-room">
                    <Icon />
                  </span>
                  <span className="door-leaf">
                    <span />
                    <span />
                  </span>
                  <span className="door-spill" />
                </span>
                <span className="door-label">
                  <strong>{service.name}</strong>
                  <span>{service.short}</span>
                </span>
              </button>
              {service.id === active && (
                <div className="pb-8 pt-6 md:hidden">
                  <Behind service={service} index={i} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-14 hidden min-h-[330px] md:block" aria-live="polite">
        <Behind key={active} service={SERVICES[index]} index={index} />
      </div>
    </div>
  );
};

export default Doors;
