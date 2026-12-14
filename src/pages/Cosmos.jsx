import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { CTA, Loader, Navbar } from "../components";
import { CTAButton, CTAGroup } from "../components/CTA";
import { VISITOR_NAME_KEY } from "../constants/social";
import { findAudience } from "../constants/studio";
import { saveAudience } from "../hooks/useAudience";
import SocialIcons from "../components/SocialIcons";
import CosmosIntro from "../scenes/CosmosIntro";
import {
  CUBE_EDGE_COLOR,
  GATE_PLACEHOLDER_INTERVAL_MS,
  GATE_PLACEHOLDERS,
  SCROLL_PAGES,
} from "../scenes/cosmosConfig";

// The menu (wordmark, links) and the social icons are shown at the start of
// the scroll, hidden in the middle of the journey, and shown again at the end.
const OVERLAY_FADE_AT = 0.15;
const OVERLAY_RETURN_AT = 0.9;
// The studio line fades in word by word over the planet between these two points.
const PLANET_TEXT_FROM = 0.68;
const PLANET_TEXT_TO = 0.88;

// Gradient-filled text (the gradient shows through the letters).
const gradientText = (gradient) => ({
  backgroundImage: gradient,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  WebkitBoxDecorationBreak: "clone",
  boxDecorationBreak: "clone",
});

// The headline over the planet, line by line. Each line runs through its own
// gradient; every word shows its slice of it, because the words move separately.
const COOL = "linear-gradient(90deg, #5ad1e6, #8fe388)";
const WARM = "linear-gradient(90deg, #ff6a4d, #e0412b, #a8231a)";
const HEADLINE_LINES = [
  ["We Help You Design", COOL],
  ["and Build Your Own", COOL],
  ["Production Line", WARM],
];
let wordCount = 0;
const HEADLINE = HEADLINE_LINES.map(([text, gradient]) => {
  let start = 0;
  return text.split(" ").map((word) => {
    const share = word.length / text.length;
    const from = start / text.length;
    start += word.length + 1;
    return {
      word,
      i: wordCount++,
      style: {
        ...gradientText(gradient),
        backgroundSize: `${100 / share}% 100%`,
        backgroundPosition: `${share < 1 ? (from / (1 - share)) * 100 : 0}% 0`,
      },
    };
  });
});
const HEADLINE_WORDS = wordCount;

function usePrefersReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function VisitorGate({ reducedMotion }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const inputRef = useRef(null);
  const formRef = useRef(null);
  const [focused, setFocused] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);

  // Cycle the example answers with a soft fade, unless the visitor is typing
  // or prefers reduced motion.
  const cycling = !reducedMotion && !focused && !name;
  useEffect(() => {
    if (!cycling || GATE_PLACEHOLDERS.length < 2) return undefined;
    let fadeTimer;
    const id = setInterval(() => {
      setHintVisible(false);
      fadeTimer = setTimeout(() => {
        setHintIndex((i) => (i + 1) % GATE_PLACEHOLDERS.length);
        setHintVisible(true);
      }, 500);
    }, GATE_PLACEHOLDER_INTERVAL_MS);
    return () => {
      clearInterval(id);
      clearTimeout(fadeTimer);
      setHintVisible(true);
    };
  }, [cycling]);
  useEffect(() => {
    if (reducedMotion) setHintIndex(0);
  }, [reducedMotion]);

  // Focus the input once the prompt has scrolled into view.
  useEffect(() => {
    const el = formRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          inputRef.current?.focus({ preventScroll: true });
      },
      { threshold: 0.9 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    // An empty box is fine: the visitor goes in without a name.
    const trimmed = name.trim();
    // "A school" or "government agency" leads to the page that fits them;
    // anyone else goes to the island, which greets them by name.
    const audience = findAudience(trimmed);
    saveAudience(audience);
    try {
      if (trimmed && !audience)
        window.sessionStorage.setItem(VISITOR_NAME_KEY, trimmed);
      else window.sessionStorage.removeItem(VISITOR_NAME_KEY);
    } catch {
      // Storage can be blocked (private mode); the gate still works.
    }
    if (!audience) navigate("/island");
    else navigate(audience === "government" ? "/government" : "/services");
  };

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className="pointer-events-auto mx-auto flex w-max max-w-full flex-col items-stretch gap-4 text-center"
    >
      {/* The form is exactly as wide as this line (w-max), so the input row
          below starts and ends flush with it. */}
      <p
        className="w-full whitespace-nowrap text-center text-[clamp(1.1rem,5.2vw,1.6rem)] font-normal text-white/90"
        aria-hidden="true"
      >
        Type <strong className="font-semibold text-white">Who Are You</strong>{" "}
        and Proceed
      </p>
      <label htmlFor="visitor-name" className="sr-only">
        Who are you?
      </label>
      <div className="flex w-full items-stretch gap-2">
        <div className="relative flex min-w-0 flex-1">
          <input
            ref={inputRef}
            id="visitor-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={(e) =>
              // Keep the field above the phone keyboard.
              setTimeout(
                () =>
                  e.target.scrollIntoView({
                    block: "center",
                    behavior: "smooth",
                  }),
                300,
              )
            }
            maxLength={40}
            placeholder={GATE_PLACEHOLDERS[0]}
            autoComplete="off"
            enterKeyHint="go"
            className="min-h-[44px] w-full rounded-full border border-white/25 bg-black/50 px-5 text-base text-white placeholder:text-transparent backdrop-blur-sm focus:border-white/60 focus:outline-none"
            onFocusCapture={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {/* Visible, fading placeholder (the real one above is for screen readers). */}
          {!name && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-5 right-4 flex items-center overflow-hidden whitespace-nowrap text-sm text-white/40 transition-opacity duration-500 sm:text-base"
              style={{ opacity: hintVisible ? 1 : 0 }}
            >
              <span className="truncate">{GATE_PLACEHOLDERS[hintIndex]}</span>
            </span>
          )}
        </div>
        <button
          type="submit"
          className="min-h-[44px] min-w-[44px] whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-4 text-base font-medium text-white backdrop-blur-sm transition hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:opacity-40"
        >
          Go →
        </button>
      </div>
    </form>
  );
}

const Cosmos = () => {
  // Scroll progress 0..1, read every frame by the 3D scene (a ref, so
  // scrolling never re-renders React).
  const progressRef = useRef(0);
  const planetTextRef = useRef(null);
  const planetCtaRef = useRef(null);
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);
  const [atStart, setAtStart] = useState(true);
  const reducedMotion = usePrefersReducedMotion();
  const [sceneReady, setSceneReady] = useState(false);
  // Wait one frame so the first rendered frame is on screen before fading in.
  const onSceneReady = useCallback(() => {
    requestAnimationFrame(() => setSceneReady(true));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      progressRef.current = Math.min(1, Math.max(0, p));
      if (planetTextRef.current) {
        const t = Math.min(
          1,
          Math.max(
            0,
            (p - PLANET_TEXT_FROM) / (PLANET_TEXT_TO - PLANET_TEXT_FROM),
          ),
        );
        planetTextRef.current.style.setProperty("--t", t);
        // The button fades in once most of the words are there.
        if (planetCtaRef.current) {
          const shown = t > 0.75;
          planetCtaRef.current.style.opacity = shown ? 1 : 0;
          planetCtaRef.current.style.visibility = shown ? "visible" : "hidden";
        }
      }
      setOverlayVisible(p < OVERLAY_FADE_AT || p > OVERLAY_RETURN_AT);
      setIntroVisible(p < OVERLAY_FADE_AT);
      setAtStart(p < 0.02);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const fade = `transition-opacity duration-500 ${
    overlayVisible ? "opacity-100" : "pointer-events-none opacity-0"
  }`;

  return (
    <div
      className="relative font-poppins text-white"
      style={{ backgroundColor: CUBE_EDGE_COLOR }}
    >
      <div className="fixed inset-0">
        <Canvas
          camera={{ fov: 75, near: 0.1, far: 2000, position: [0, 0, 3] }}
          dpr={[1, 2]}
        >
          <Suspense fallback={<Loader />}>
            <CosmosIntro
              progressRef={progressRef}
              reducedMotion={reducedMotion}
              onReady={onSceneReady}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Covers the canvas in the picture's edge colour until the scene has
          loaded, then fades out, so nothing jumps from black to space. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[15] transition-opacity duration-[1200ms] ease-out"
        style={{
          backgroundColor: CUBE_EDGE_COLOR,
          opacity: sceneReady ? 0 : 1,
        }}
      />

      {/* The studio line over the planet. Each word fades in as the visitor
          scrolls. Only the button takes clicks. */}
      <div
        ref={planetTextRef}
        className="scrub pointer-events-none fixed inset-x-[6vw] top-[17vh] z-10 text-center sm:top-[26vh]"
      >
        <h1
          className="whitespace-nowrap text-[clamp(1.7rem,4.6vw,4.5rem)] font-bold leading-[1.12]"
          style={{
            "--n": HEADLINE_WORDS + 1,
            filter:
              "drop-shadow(0 3px 10px rgba(0,0,0,0.65)) drop-shadow(0 1px 2px rgba(0,0,0,0.7))",
          }}
        >
          <span className="sr-only">Door Inside Your Brain Studio. </span>
          {HEADLINE.map((line) => (
            <span key={line[0].word} className="block">
              {line.map(({ word, i, style }) => (
                <span key={word}>
                  <span className="w" style={{ "--i": i }}>
                    <i style={style}>{word}</i>
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div
          ref={planetCtaRef}
          className="pointer-events-auto mx-auto mt-6 w-fit transition-[opacity,visibility] duration-700"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <CTAGroup>
            <CTAButton
              to="/services"
              label={
                <span>
                  Open the{" "}
                  <strong className="font-bold">Doors Inside Your Mind</strong>
                </span>
              }
              hoverLabel="See our services"
              variant="glow"
              size="lg"
              autoSwap
              restMs={6000}
              altMs={6000}
            />
          </CTAGroup>
        </div>
      </div>

      {/* Call to action under the artwork's "Your Creative Partner" line, in
          the opening frame only. The art's text sits just below the centre of
          the screen; how far below depends on how wide the face appears
          (full width on landscape screens, 60% of it on portrait ones). */}
      <div
        className={`fixed inset-x-0 z-20 top-[calc(50vh+5.7vw+28px)] px-5 portrait:top-[calc(50vh+9.5vw+28px)] transition-opacity duration-500 ${
          introVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!introVisible}
      >
        <CTA
          tone="dark"
          text=""
          buttonLabel={
            <>
              <strong className="font-bold">Beautiful</strong> &amp;{" "}
              <strong className="font-bold">Smart</strong> →
            </>
          }
          hoverLabel="Contact us"
          autoSwap
        />
      </div>

      <Navbar hidden={!overlayVisible} />

      <div
        className={`fixed bottom-5 right-5 z-20 sm:bottom-6 sm:right-8 ${fade}`}
      >
        <SocialIcons />
      </div>

      <div
        className={`pointer-events-none fixed bottom-16 left-1/2 z-20 -translate-x-1/2 text-center text-xs uppercase tracking-[0.3em] text-white/70 transition-opacity duration-500 sm:bottom-6 ${
          atStart ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!atStart}
      >
        Scroll
        <div className="mx-auto mt-2 h-8 w-px animate-pulse bg-white/60" />
      </div>

      {/* Scroll track: its height sets how long the trip takes. */}
      <div
        className="pointer-events-none relative z-10"
        style={{ height: `${SCROLL_PAGES * 100}vh` }}
      >
        <section className="absolute inset-x-0 bottom-0 flex h-screen items-end justify-center px-5 pb-[22vh] sm:pb-[9vh]">
          <VisitorGate reducedMotion={reducedMotion} />
        </section>
      </div>
    </div>
  );
};

export default Cosmos;
