import { useInView } from "../hooks/useInView";

// Text that arrives with movement instead of a plain fade (see "Reveals" in
// index.css). Both show at once when the visitor prefers reduced motion.

/** A heading whose words rise out of a mask, one after another. */
export const Title = ({ as: Tag = "h2", children, className = "", still }) => {
  const [ref, seen] = useInView();
  const words = String(children).split(" ");
  return (
    <Tag
      ref={ref}
      aria-label={children}
      className={`unmask glow-text ${seen || still ? "on" : ""} ${className}`}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true">
          <span className="w" style={{ "--i": i }}>
            <i>{word}</i>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
};

/** A block that is uncovered from left to right as it drifts up. */
export const Wipe = ({ children, className = "", delay = 0 }) => {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={`wipe ${seen ? "on" : ""} ${className}`}>
      <div style={{ transitionDelay: `${delay}ms` }}>{children}</div>
    </div>
  );
};
