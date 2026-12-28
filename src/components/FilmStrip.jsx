import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

import { useMediaQuery, useReducedMotion } from "../hooks/useReducedMotion";
import DocSheets from "./DocSheets";
import VideoDialog from "./VideoDialog";

const asset = (path) =>
  path.startsWith("http") ? path : import.meta.env.BASE_URL + path;

// A silent, looping copy of the video that starts once a frame has been in
// the middle for a moment, so passing frames load nothing.
const SilentLoop = ({ id }) => {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 700);
    return () => clearTimeout(t);
  }, []);
  // Keep the poster up while the player shows its own start screen.
  useEffect(() => {
    if (!on) return undefined;
    const t = setTimeout(() => setPlaying(true), 4200);
    return () => clearTimeout(t);
  }, [on]);
  if (!on) return null;
  return (
    <iframe
      title=""
      tabIndex={-1}
      aria-hidden="true"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&disablekb=1`}
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      className={`pointer-events-none absolute inset-0 h-full w-full border-0 ${playing ? "" : "invisible"}`}
    />
  );
};

const Picture = ({ project, live }) => {
  if (project.kind === "video") {
    return (
      <>
        <img
          src={asset(project.poster)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {live && <SilentLoop id={project.video} />}
      </>
    );
  }
  if (project.kind === "site") {
    return (
      <img
        src={asset("cube-face.jpg")}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  if (project.kind === "link") {
    return (
      <img
        src={asset(project.poster)}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  if (project.kind === "phones") {
    return (
      <span className="phones">
        {project.screens.map((src) => (
          <img key={src} src={asset(src)} alt="" loading="lazy" />
        ))}
      </span>
    );
  }
  if (project.kind === "docs") return <DocSheets fan />;
  // NFC: a tag calling out to a phone.
  return (
    <svg viewBox="0 0 400 300" className="nfc absolute inset-0 h-full w-full">
      {[38, 70, 102, 134].map((r, i) => (
        <path
          key={r}
          style={{ "--i": i }}
          d={`M ${150 + r * 0.72} ${150 - r * 0.72} A ${r} ${r} 0 0 1 ${150 + r * 0.72} ${150 + r * 0.72}`}
        />
      ))}
      <circle cx="150" cy="150" r="16" />
    </svg>
  );
};

const action = (project) =>
  ({
    video: "Play with sound",
    link: "Open and try",
    docs: "See the sample pages",
    site: "Go to the start",
  })[project.kind];

const Words = ({ project }) => (
  <>
    <p className="text-white/70">{project.problem}</p>
    <p className="mt-1">{project.made}</p>
    <p className="mt-1 text-cyan-200">{project.result}</p>
  </>
);

// The strip: a tall section whose inside stays put while the frames travel
// sideways with the scroll. The frame in the middle is the biggest.
function Strip({ items, open }) {
  const section = useRef(null);
  const holes = useRef([]);
  const frames = useRef([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const current = items[Math.min(active, items.length - 1)];

  const layout = useCallback(() => {
    const el = section.current;
    if (!el) return;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const room = el.offsetHeight - vh;
    const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room));
    // Linger on each frame: ease the fractional part of the position.
    const raw = p * (items.length - 1);
    const whole = Math.floor(raw);
    const part = raw - whole;
    const f = whole + part * part * part * (part * (part * 6 - 15) + 10);

    const gap = Math.max(18, vw * 0.025);
    const sizes = items.map((item, i) => {
      const near = 1 - Math.min(1, Math.abs(i - f));
      const tall = Math.min(vh * 0.56, (vw * 0.66) / item.aspect);
      const height = tall * (0.46 + 0.54 * near);
      return { height, width: height * item.aspect };
    });
    let x = 0;
    const centres = sizes.map(({ width }) => {
      const c = x + width / 2;
      x += width + gap;
      return c;
    });
    const a = Math.floor(f);
    const b = Math.min(items.length - 1, a + 1);
    const focus = centres[a] + (centres[b] - centres[a]) * (f - a);
    sizes.forEach(({ height, width }, i) => {
      const s = frames.current[i]?.style;
      if (!s) return;
      s.width = `${width}px`;
      s.height = `${height}px`;
      s.transform = `translate(${centres[i] - focus - width / 2}px, -50%)`;
    });
    holes.current.forEach((h) => {
      if (h) h.style.backgroundPositionX = `${-focus}px`;
    });
    setActive(Math.round(f));
  }, [items]);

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
    const el = section.current;
    const room = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (items.length > 1 ? i / (items.length - 1) : 0) * room,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={section}
      aria-label="Projects"
      style={{ height: `${100 + (items.length - 1) * 75}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-[84px]">
        <div ref={(el) => (holes.current[0] = el)} className="film-holes" />
        <ul className="relative h-[60vh] shrink-0">
          {items.map((item, i) => (
            <li
              key={item.id}
              ref={(el) => (frames.current[i] = el)}
              className="absolute left-1/2 top-1/2 will-change-transform"
            >
              <button
                type="button"
                aria-label={
                  action(item) ? `${item.name}. ${action(item)}` : item.name
                }
                onFocus={(e) => e.target.matches(":focus-visible") && goTo(i)}
                onClick={() => (i === active ? open(item) : goTo(i))}
                className={`film-frame ${i === active ? "is-active" : ""}`}
              >
                <Picture project={item} live={i === active && !reduced} />
              </button>
            </li>
          ))}
        </ul>
        <div ref={(el) => (holes.current[1] = el)} className="film-holes" />
        <div
          key={current.id}
          aria-live="polite"
          className="caption page-x grid w-full gap-x-12 gap-y-2 pt-4 md:grid-cols-[1fr_1.2fr]"
        >
          <div>
            <h2 className="glow-text text-2xl font-bold xl:text-4xl">
              {current.name}
            </h2>
            {action(current) && (
              <button
                type="button"
                onClick={() => open(current)}
                className="min-h-[44px] font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-100"
              >
                {action(current)}
              </button>
            )}
          </div>
          <div className="text-sm leading-relaxed xl:text-base">
            <Words project={current} />
          </div>
        </div>
      </div>
    </section>
  );
}

// Phones and reduced motion: the same frames, one under another.
const Stack = ({ items, open }) => (
  <ul className="page-x space-y-16">
    {items.map((item) => (
      <li key={item.id}>
        <button
          type="button"
          aria-label={
            action(item) ? `${item.name}. ${action(item)}` : item.name
          }
          onClick={() => open(item)}
          className="film-frame is-active mx-auto"
          style={{
            aspectRatio: item.aspect,
            width: `min(100%, calc(70vh * ${item.aspect}))`,
            height: "auto",
          }}
        >
          <Picture project={item} />
        </button>
        <h2 className="glow-text mt-5 text-2xl font-bold">{item.name}</h2>
        <div className="mt-2">
          <Words project={item} />
        </div>
        {action(item) && (
          <button
            type="button"
            onClick={() => open(item)}
            className="min-h-[44px] font-medium text-cyan-300 underline underline-offset-4"
          >
            {action(item)}
          </button>
        )}
      </li>
    ))}
  </ul>
);

const FilmStrip = ({ items }) => {
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const roomy = useMediaQuery("(min-width: 768px) and (min-height: 560px)");
  const reduced = useReducedMotion();
  const open = (item) => {
    if (item.kind === "video") setVideo(item);
    else if (item.kind === "docs") navigate("/government#samples");
    else if (item.url) window.open(item.url, "_blank", "noopener");
    else if (item.to) navigate(item.to);
  };
  return (
    <>
      {roomy && !reduced ? (
        <Strip items={items} open={open} />
      ) : (
        <Stack items={items} open={open} />
      )}
      {video && <VideoDialog project={video} onClose={() => setVideo(null)} />}
    </>
  );
};

export default FilmStrip;
