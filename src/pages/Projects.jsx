import { Link } from "react-router-dom";

import ProjectThumbs from "../components/ProjectThumbs";
import { Title, Wipe } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import { PROJECTS } from "../constants/studio";

const Projects = () => (
  <SpacePage title="Projects">
    <div className="page-x">
      <Title
        as="h1"
        className="mb-12 text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.08]"
      >
        Things we made real
      </Title>
      <ProjectThumbs items={PROJECTS}>
        <Wipe>
          <Link to="/contact" className="thumb thumb-yours">
            <span className="thumb-door">
              <span className="thumb-leaf">The next door is yours</span>
            </span>
            <span className="thumb-name">Start a project</span>
          </Link>
        </Wipe>
      </ProjectThumbs>
    </div>
  </SpacePage>
);

export default Projects;
