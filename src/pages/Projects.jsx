import AudiencePicker from "../components/AudiencePicker";
import ChessterosPitch from "../components/ChessterosPitch";
import { CTAButton } from "../components/CTA";
import FilmStrip from "../components/FilmStrip";
import { Title } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import { CHESSTEROS_FOR, PROJECTS } from "../constants/studio";
import { useAudience } from "../hooks/useAudience";

const Projects = () => {
  const [audience, setAudience] = useAudience();
  const items = audience
    ? PROJECTS.filter((p) => p.for.includes(audience))
    : PROJECTS;
  const chessFirst = !audience || CHESSTEROS_FOR.includes(audience);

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

      {/* Chessteros leads, unless the visitor asked for work it is not for. */}
      {chessFirst && <ChessterosPitch />}
      <div className={chessFirst ? "mt-24" : ""}>
        {chessFirst && (
          <div className="page-x pb-10">
            <Title className="text-3xl font-bold sm:text-5xl">
              More things we made
            </Title>
          </div>
        )}
        <FilmStrip key={audience ?? "all"} items={items} />
      </div>
      {!chessFirst && (
        <div className="mt-24">
          <ChessterosPitch />
        </div>
      )}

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
