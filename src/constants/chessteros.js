// The Chessteros presentation at /projects/chessteros. Pictures live in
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
  title: "Chessteros",
  lead: "A world where learning feels like a game",
  text: "Children join a house led by a great Georgian, learn with the poet Shota Rustaveli, find a teacher nearby, and turn their own ideas into objects they can hold.",
};

// The pages of the app, in the order of its menu, ending on the Laboratory.
// `for` says who the page is for, `state` what a visitor will find there today.
// `pop` stands in front of the screen.
export const PAGES = [
  {
    id: "houses",
    name: "Houses",
    title: "A team to belong to",
    text: "Four questions sort every child into one of five houses, each led by a figure from Georgian history. What they learn earns points for the whole house in a monthly cup.",
    for: "Belonging: a reason to come back tomorrow",
    state: "Open. The other houses' points are samples.",
    shots: ["sorting", "houses"],
    pop: ["vazha"],
  },
  {
    id: "classes",
    name: "Classes",
    title: "Lessons that feel like a journey",
    text: "Every subject is a painted road through Georgia, taken one short task at a time. Shota waits at every stop, and the child sees their own level grow.",
    for: "Learning: small steps, every day",
    state: "The first subject, chess, is open. Math and Languages come next.",
    shots: ["classes"],
    pop: ["shota"],
  },
  {
    id: "tutors",
    name: "Tutors",
    title: "From the screen to a real teacher",
    text: "A searchable list of after-school clubs in Tbilisi: robotics, sports, arts, literature and chess. Parents compare them and pick one for a trial lesson.",
    for: "Parents and clubs: finding each other",
    state: "A preview with sample listings.",
    shots: ["tutors"],
    pop: ["saba"],
  },
  {
    id: "laboratory",
    name: "Laboratory",
    title: "Imagine it, then make it real",
    text: "Seven steps lead from an idea to an object: concept, sculpt, fill gaps, mold, print, materials, cast. It is how our own workshop makes things.",
    for: "Making: design, engineering and patience",
    state: "A concept you can click through with one sample object.",
    shots: ["lab-concept", "lab-mold", "lab-cast"],
    pop: ["rook"],
  },
];
