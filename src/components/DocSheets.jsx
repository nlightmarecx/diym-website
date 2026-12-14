import { useInView } from "../hooks/useInView";

// Four sample pages of a capability statement, drawn in HTML. The company and
// every number are invented: real client documents are never shown.

const Head = ({ children }) => <p className="sheet-head">{children}</p>;

const PAGES = [
  {
    id: "cover",
    className: "sheet-cover",
    body: (
      <>
        <svg viewBox="0 0 40 40" className="sheet-mark" aria-hidden="true">
          <path d="M4 34 20 6l16 28H25L20 24l-5 10z" fill="currentColor" />
        </svg>
        <div>
          <p className="sheet-title">Sample Ridge Works</p>
          <p>Capability statement</p>
        </div>
        <p className="sheet-foot">Invented company. Version 1.0</p>
      </>
    ),
  },
  {
    id: "summary",
    body: (
      <>
        <Head>Executive summary</Head>
        <p className="sheet-lead">
          We restore mountain paths and the signs that guide people along them.
        </p>
        <div className="sheet-numbers">
          <p>
            <b>120 km</b>paths restored
          </p>
          <p>
            <b>38</b>trained local staff
          </p>
          <p>
            <b>14</b>municipal projects
          </p>
        </div>
        <p>
          Our crews live near the trails they repair, so work continues after
          the contract ends.
        </p>
        <p className="sheet-foot">Sample numbers</p>
      </>
    ),
  },
  {
    id: "capabilities",
    body: (
      <>
        <Head>Capabilities</Head>
        <ul className="sheet-list">
          <li>
            <b>Survey</b>Condition maps and cost plans
          </li>
          <li>
            <b>Build</b>Stone, timber and drainage
          </li>
          <li>
            <b>Guide</b>Signs, maps and NFC posts
          </li>
          <li>
            <b>Maintain</b>Seasonal checks with local crews
          </li>
        </ul>
        <div className="sheet-bars" aria-hidden="true">
          {[42, 58, 71, 94].map((h) => (
            <i key={h} style={{ height: `${h}%` }} />
          ))}
        </div>
        <p className="sheet-foot">Projects per year, sample data</p>
      </>
    ),
  },
  {
    id: "team",
    body: (
      <>
        <Head>Team and structure</Head>
        <div className="sheet-tree" aria-hidden="true">
          <i>Director</i>
          <span>
            <i>Survey</i>
            <i>Build</i>
            <i>Community</i>
          </span>
        </div>
        <ul className="sheet-list">
          <li>
            <b>Certificates</b>Listed here
          </li>
          <li>
            <b>Registration</b>ID and codes here
          </li>
          <li>
            <b>Contact</b>One named person
          </li>
        </ul>
        <p className="sheet-foot">Sample page</p>
      </>
    ),
  },
];

/** `fan` stacks the pages like a hand of cards; otherwise they lie in a row. */
const DocSheets = ({ fan = false }) => {
  const [ref, seen] = useInView();
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Four sample document pages for an invented company: cover, executive summary, capabilities, and team."
      className={`${fan ? "sheets-fan" : "sheets-row"} ${seen ? "on" : ""}`}
    >
      {PAGES.map((page, i) => (
        <div
          key={page.id}
          className={`sheet ${page.className ?? ""}`}
          style={{ "--i": i }}
        >
          <div>{page.body}</div>
        </div>
      ))}
    </div>
  );
};

export default DocSheets;
