import { FIGURES } from "../constants/chessteros";
import DocSheets from "./DocSheets";

const asset = (path) =>
  path.startsWith("http") ? path : import.meta.env.BASE_URL + path;
const chessteros = (name) => asset(`images/chessteros/${name}.webp`);

/** What a project looks like, on its thumbnail and on its own page. Fills the
    positioned box around it. */
const ProjectPicture = ({ project, thumb }) => {
  if (project.kind === "phones") {
    return (
      <span className="phones">
        {project.screens.map((src) => (
          <img key={src} src={asset(src)} alt="" />
        ))}
      </span>
    );
  }
  if (project.kind === "docs") return <DocSheets fan />;
  if (project.kind === "app") {
    return (
      <>
        <img src={chessteros("valley")} alt="" />
        <span className="thumb-app-name">{project.name}</span>
        <span className="thumb-app-figures">
          {FIGURES.map((f) => (
            <img key={f.id} src={chessteros(f.id)} alt="" />
          ))}
        </span>
      </>
    );
  }
  if (project.kind === "nfc") {
    // A tag calling out to a phone.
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
  }
  return (
    <img
      src={asset(project.poster)}
      alt=""
      style={thumb ? project.crop : undefined}
    />
  );
};

export default ProjectPicture;
