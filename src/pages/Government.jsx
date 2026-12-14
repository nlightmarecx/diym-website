import { useState } from "react";

import { CTAButton } from "../components/CTA";
import DocSheets from "../components/DocSheets";
import { Title } from "../components/Reveal";
import SpacePage from "../components/SpacePage";
import { GOVERNMENT, LEGAL_ENTITY } from "../constants/government";

const h2 = "text-2xl font-bold sm:text-4xl";

// Same world, motion turned down: evaluators read this page at a desk.
// The words are in constants/government.js, in English and Georgian.
const Government = () => {
  const [lang, setLang] = useState("en");
  const t = GOVERNMENT[lang];
  const request = (
    <CTAButton
      to="/contact?need=capability"
      label={t.request}
      variant="cyan"
      size="lg"
    />
  );

  return (
    <SpacePage title={t.title} lang={lang}>
      <div className="page-x">
        <div role="group" aria-label="Language" className="flex gap-6">
          {[
            ["en", "English"],
            ["ka", "ქართული"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              lang={id}
              aria-pressed={lang === id}
              onClick={() => setLang(id)}
              className={`min-h-[44px] underline-offset-8 hover:text-cyan-200 ${
                lang === id
                  ? "font-semibold text-cyan-300 underline decoration-2"
                  : "text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <Title
          key={lang}
          still
          as="h1"
          className="mt-4 max-w-[20ch] text-3xl font-bold leading-[1.2] sm:text-6xl"
        >
          {t.title}
        </Title>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
          {t.intro}
        </p>
        <div className="mt-8">{request}</div>
      </div>

      <section className="page-x mt-24">
        <h2 className={h2}>{t.packagesTitle}</h2>
        <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.packages.map((p) => (
            <div key={p.name}>
              <h3 className="text-xl font-semibold text-cyan-300">{p.name}</h3>
              <p className="mt-1 text-white/80">{p.text}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-cyan-300">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="samples" className="page-x mt-24 scroll-mt-28">
        <h2 className={h2}>{t.writingTitle}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
          {t.writing}
        </p>
        <div className="mt-10">
          <DocSheets />
        </div>
        <p className="mt-5 text-white/80">{t.samplesNote}</p>
      </section>

      <section className="page-x mt-24 grid gap-x-16 gap-y-16 lg:grid-cols-2">
        <div>
          <h2 className={h2}>{t.factsTitle}</h2>
          <dl className="mt-6 space-y-4">
            {[
              ...t.facts,
              [
                t.entityLabel,
                LEGAL_ENTITY
                  ? `${LEGAL_ENTITY.name}, ${LEGAL_ENTITY.id}`
                  : t.entityNone,
              ],
            ].map(([k, v]) => (
              <div
                key={k}
                className="sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="text-white/70">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className={h2}>{t.cpvTitle}</h2>
          <table className="mt-6 w-full text-left">
            <tbody>
              {t.cpv.map(([code, name]) => (
                <tr key={code} className="align-top">
                  <th
                    scope="row"
                    className="whitespace-nowrap py-2 pr-6 font-medium tabular-nums text-cyan-300"
                  >
                    {code}
                  </th>
                  <td className="py-2">{name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-x mt-24">
        <p className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
          {t.closing}
        </p>
        <div className="mt-8">{request}</div>
      </section>
    </SpacePage>
  );
};

export default Government;
