import { CTA } from "../components";
import SocialIcons from "../components/SocialIcons";
import { projects } from "../constants";

// Projects, in the same style as the Contact page: space background, a
// glowing title and dark cards with a cyan border.
const Projects = () => {
  return (
    <section
      className="relative min-h-screen bg-black bg-cover bg-center px-5 pb-16 pt-28 font-poppins text-white sm:bg-fixed sm:px-10"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.55)), url(${import.meta.env.BASE_URL}space-background.jpg)`,
      }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col-reverse items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <h1
              className="text-4xl font-bold sm:text-5xl"
              style={{ textShadow: "0 0 1px cyan, 0 0 22px royalblue" }}
            >
              Our Projects
            </h1>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-cyan-300/80">
              Door Inside Your Brain Studio
            </p>
          </div>
          <SocialIcons className="sm:pt-3" size={20} />
        </div>

        <p className="mt-6 max-w-2xl text-white/[0.85]">
          Physical objects that tell stories: hand-cast pieces, smart toys with
          NFC tags and the apps that bring them to life.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col rounded-lg border-2 border-[rgba(0,255,255,0.65)] bg-black/60 p-5 shadow-[0_0_7.5px_4px_royalblue] backdrop-blur-sm"
            >
              <h2 className="text-xl font-semibold text-cyan-300">
                {project.name}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/[0.85]">
                {project.description}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-send mt-5 inline-flex min-h-[44px] items-center justify-center self-start rounded px-5 text-sm font-bold"
              >
                {project.linkLabel || "Visit"} →
              </a>
            </article>
          ))}
        </div>

        <CTA
          tone="dark"
          text="Have an idea? Let's make it real"
          className="pt-16"
        />
      </div>
    </section>
  );
};

export default Projects;
