// The Chessteros presentation on the Projects page. Pictures live in
// public/images/chessteros and show the app as it was on 28 December 2026.
// Tutors shows sample club names: the prices and ratings in the app are made up.

export const APP_URL = "https://nlightmarecx.github.io/chessteros-app/";

// The five houses, left to right, in the app's own fixed order.
export const FIGURES = [
  { id: "saba", name: "Sulkhan-Saba Orbeliani" },
  { id: "vakhushti", name: "Vakhushti Bagrationi" },
  { id: "ilia", name: "Ilia Chavchavadze" },
  { id: "vazha", name: "Vazha-Pshavela" },
  { id: "ekvtime", name: "Ekvtime Takaishvili" },
];

export const PITCH = {
  door: "One of our doors leads to Chessteros",
  title: "Chessteros",
  lead: "Chess that children want to come back to.",
  text: "Many children find chess dry. In Chessteros they learn it from the poet Shota Rustaveli, play for a house led by a great Georgian, and shape chess pieces of their own.",
  endTitle: "Then the game leaves the screen",
  endText:
    "Children cast their own pieces in our molds and take them home. A tap on a finished piece opens a web app.",
};

// The pages of the app, in the order of its menu. `for` says who the page is
// for, `state` what a visitor will find there today. `pop` stands in front of
// the screen.
export const PAGES = [
  {
    id: "houses",
    name: "Houses",
    title: "A team to play for",
    text: "Four questions sort every player into one of five houses. From then on, each puzzle and each Duel earns points for that house in the monthly House Cup.",
    for: "Belonging: a reason to come back tomorrow",
    state: "Open to play. The other houses' points are samples.",
    shots: ["houses", "sorting"],
    pop: ["vazha"],
  },
  {
    id: "classes",
    name: "Classes",
    title: "Lessons that feel like a journey",
    text: "Chess is a painted road through Georgia, from checkmate in one move up to a grandmaster mix. Shota waits at every stop, and the player's Elo grows along the way.",
    for: "Learning: one short puzzle at a time",
    state: "Chess is open. Math and Languages come next.",
    shots: ["chess", "classes"],
    pop: ["shota"],
  },
  {
    id: "tutors",
    name: "Tutors",
    title: "From the screen to a real teacher",
    text: "A searchable list of after-school clubs in Tbilisi: chess, robotics, sports, arts and literature. Parents compare them and pick one for a trial lesson.",
    for: "Parents and clubs: finding each other",
    state: "A preview with sample listings.",
    shots: ["tutors"],
    pop: ["saba"],
  },
  {
    id: "laboratory",
    name: "Laboratory",
    title: "Imagine a piece, then make it real",
    text: "Seven steps lead from an idea to an object: concept, sculpt, fill gaps, mold, print, materials, cast. It is how our own workshop makes chess pieces.",
    for: "Making: design, engineering and patience",
    state: "A concept you can click through with one sample piece.",
    shots: ["lab-concept", "lab-mold", "lab-cast"],
    pop: ["rook"],
  },
  {
    id: "duel",
    name: "Duel",
    title: "Train a Hero, then watch it play",
    text: "Every solved puzzle makes the player's Hero stronger. In a Duel the Hero plays, and the match stops at key moments so the child can find the best move.",
    for: "Thinking: practice that pays off",
    state: "Open to play, against computer rivals.",
    shots: ["duel-stop", "duel"],
    pop: ["vakhushti", "ekvtime"],
  },
];
