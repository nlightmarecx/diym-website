import AudiencePicker from "../components/AudiencePicker";
import { CTAButton } from "../components/CTA";
import FilmStrip from "../components/FilmStrip";
import { Title } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import { LIVE_LINKS, PROJECTS } from "../constants/studio";
import { useAudience } from "../hooks/useAudience";

const Projects = () => {
  const [audience, setAudience] = useAudience();
  const items = audience
    ? PROJECTS.filter((p) => p.for.includes(audience))
    : PROJECTS;

  return (
    <SpacePage title="Projects">
      <div className="page-x pb-14">
        <Title
          as="h1"
          className="text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.08]"
        >
          Things we made real
        </Title>
        <div className="mt-6">
          <AudiencePicker
            label="Show work for"
            all="Everyone"
            value={audience}
            onChange={setAudience}
          />
        </div>
      </div>

      <FilmStrip key={audience ?? "all"} items={items} />

      <section className="page-x mt-24">
        <Title className="text-3xl font-bold sm:text-5xl">Open and try</Title>
        <ul className="mt-6">
          {LIVE_LINKS.map((l) => (
            <li key={l.name}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-baseline gap-x-6 py-3"
              >
                <span className="text-2xl font-semibold text-cyan-300 underline decoration-cyan-300/40 underline-offset-8 transition-transform duration-300 group-hover:translate-x-3 group-hover:decoration-cyan-300 sm:text-4xl">
                  {l.name}
                </span>
                <span className="text-white/80">{l.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="page-x mt-24 flex flex-wrap items-center gap-x-10 gap-y-6">
        <Title className="text-3xl font-bold sm:text-5xl">
          The next frame is yours
        </Title>
        <CTAButton to="/contact" label="Start a project" size="lg" />
      </div>
    </SpacePage>
  );
};

export default Projects;
