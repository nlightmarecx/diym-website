import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import ChessterosPitch from "../components/ChessterosPitch";
import ProjectPicture from "../components/ProjectPicture";
import ProjectThumbs from "../components/ProjectThumbs";
import { Title, Wipe } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import VideoDialog from "../components/VideoDialog";
import { PROJECTS } from "../constants/studio";

const actionClass =
  "contact-send inline-flex min-h-[52px] items-center rounded px-7 text-lg font-bold";

const Action = ({ project, play }) => {
  if (project.kind === "video") {
    return (
      <button type="button" onClick={play} className={actionClass}>
        Play the video
      </button>
    );
  }
  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={actionClass}
      >
        Open and try
      </a>
    );
  }
  if (project.to) {
    return (
      <Link to={project.to} className={actionClass}>
        {project.toLabel}
      </Link>
    );
  }
  return null;
};

const Story = ({ project }) => {
  const [playing, setPlaying] = useState(false);
  const play = () => setPlaying(true);
  const Frame = project.kind === "video" ? "button" : "div";
  return (
    <div className="page-x grid items-center gap-x-16 gap-y-10 md:grid-cols-2">
      <Wipe>
        <Frame
          {...(project.kind === "video" && {
            type: "button",
            onClick: play,
            "aria-label": `Play the video: ${project.name}`,
          })}
          className="project-picture mx-auto"
          style={{
            aspectRatio: project.aspect,
            width: `min(100%, calc(74vh * ${project.aspect}))`,
          }}
        >
          <ProjectPicture project={project} />
        </Frame>
      </Wipe>
      <div>
        <Title
          as="h1"
          className="text-[clamp(2.2rem,4.4vw,4.2rem)] font-bold leading-[1.1]"
        >
          {project.name}
        </Title>
        <p className="mt-3 text-lg text-cyan-200">{project.type}</p>
        <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed sm:text-xl">
          <p className="text-white/75">{project.problem}</p>
          <p>{project.made}</p>
          <p>{project.result}</p>
        </div>
        <div className="mt-9">
          <Action project={project} play={play} />
        </div>
      </div>
      {playing && (
        <VideoDialog project={project} onClose={() => setPlaying(false)} />
      )}
    </div>
  );
};

/** One project's own page, with the next ones underneath. */
const Project = () => {
  const { id } = useParams();
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index < 0) return <Navigate to="/projects" replace />;
  const project = PROJECTS[index];
  const app = project.kind === "app";
  const next = [1, 2, 3, 4].map((n) => PROJECTS[(index + n) % PROJECTS.length]);

  return (
    <SpacePage key={id} title={project.name} flush={app}>
      {app ? <ChessterosPitch /> : <Story project={project} />}
      <div className="page-x mt-28">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <Title className="text-3xl font-bold sm:text-5xl">
            More projects
          </Title>
          <Link
            to="/projects"
            className="py-2 text-lg text-cyan-300 underline underline-offset-4 hover:text-cyan-100"
          >
            See all
          </Link>
        </div>
        <ProjectThumbs items={next} className="thumbs thumbs-row" />
      </div>
    </SpacePage>
  );
};

export default Project;
