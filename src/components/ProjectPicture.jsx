import { FIGURES } from "../constants/chessteros";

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
  return (
    <img
      src={asset(project.poster)}
      alt=""
      style={thumb ? project.crop : undefined}
    />
  );
};

export default ProjectPicture;
