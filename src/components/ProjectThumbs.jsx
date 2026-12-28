import { Link } from "react-router-dom";

import ProjectPicture from "./ProjectPicture";
import { Wipe } from "./Reveal";

const Thumb = ({ project }) => (
  <Link to={`/projects/${project.id}`} className="thumb">
    <span className="thumb-door">
      <span className="thumb-leaf">
        <ProjectPicture project={project} thumb />
      </span>
    </span>
    <span className="thumb-name">{project.name}</span>
    <span className="thumb-type">{project.type}</span>
  </Link>
);

/** Projects side by side; pointing at one opens it like a door. */
const ProjectThumbs = ({ items, className = "thumbs", children }) => (
  <ul className={className}>
    {items.map((project, i) => (
      <li key={project.id}>
        <Wipe delay={(i % 4) * 90}>
          <Thumb project={project} />
        </Wipe>
      </li>
    ))}
    {children && <li>{children}</li>}
  </ul>
);

export default ProjectThumbs;
