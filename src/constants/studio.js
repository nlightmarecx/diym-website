// All the words on the Studio, Services, Projects and Contact pages live here.
// (The Government page has its own file, government.js, in two languages.)
// The source is the approved "DIYB studio website plan".

export const PROMISE = {
  lead: "If anything can be made at its best, the better product is the one with the better vision.",
  close: "We engineer that vision.",
};

export const VISION_ENGINEERING =
  "Anything can be made now. The difference is whose vision shapes it. Vision Engineering is how we find the idea that makes you unmistakable, give it a look and a feel, and engineer it into things people can see, touch and use.";

// Who we work with. `door` is the service door that opens first for them.
// `match` recognises what a visitor types into the landing page's
// "Who are you" box; the first match wins, so NGO comes before government
// ("non-governmental" contains "government").
export const AUDIENCES = [
  {
    id: "schools",
    label: "Schools",
    match: /school|kindergarten|teacher|universit|სკოლა/i,
    door: "education",
  },
  {
    id: "clubs",
    label: "Clubs",
    match: /\bclubs?\b|კლუბი/i,
    door: "education",
  },
  {
    id: "fashion",
    label: "Fashion designers",
    match: /fashion|designer|apparel|clothing|დიზაინერი/i,
    door: "engineering",
  },
  {
    id: "creators",
    label: "Creators",
    match: /creator|artist|youtuber|influencer|streamer/i,
    door: "vision",
  },
  {
    id: "companies",
    label: "Companies",
    match: /compan|\bbrand|business|start.?up|კომპანია/i,
    door: "vision",
  },
  {
    id: "ngo",
    label: "NGOs",
    match: /\bngos?\b|non.?profit|non.?gov|foundation|charit|არასამთავრობო/i,
    door: "consulting",
  },
  {
    id: "government",
    label: "Government",
    match:
      /\bgov(ernment|t)?\b|ministr|municipal|city hall|public (agency|sector)|სამინისტრო|მერია|სახელმწიფო/i,
    door: "consulting",
  },
];

export const findAudience = (text) =>
  AUDIENCES.find((a) => a.match.test(text))?.id ?? null;

// The five service doors, in order. `color` runs along the cyan → green → red
// of the "Door Inside Your Brain" artwork. `need` preselects a chip on the
// contact form.
export const SERVICES = [
  {
    id: "vision",
    name: "Design and Vision Engineering",
    short: "Every project starts here",
    color: "#22d3ee",
    lead: "We find the idea that makes you unmistakable, then give it a look people remember.",
    inside: [
      "Vision and concept development",
      "Brand identity and visual design",
      "UX design",
      "Websites, 3D and interactive sites",
      "Presentation decks",
    ],
    proof: "Chessteros, DIYB and the website you are walking through.",
    start: "Vision Session",
    startText:
      "One workshop. You leave with a one-sentence vision and a taste board.",
    need: "design",
  },
  {
    id: "consulting",
    name: "Consulting",
    short: "Strategy, grants, tenders",
    color: "#34d3a6",
    lead: "We help you decide what is worth making, and write the document that gets it approved.",
    inside: [
      "Creative direction and design strategy",
      "Grant and tender proposals",
      "Capability statements and company profiles",
      "Investor and pitch decks",
    ],
    proof:
      "Hands-on experience writing proposals for US federal tenders, and a Social Impact Award Georgia 2023 finalist project.",
    start: "Document review",
    startText:
      "Send one proposal or profile. We mark up what to fix and what to cut.",
    need: "proposal",
  },
  {
    id: "making",
    name: "Inventions and making",
    short: "Prints, molds, casts",
    color: "#8fe388",
    lead: "We invent the object, print it, mold it and cast it in our own workshop.",
    inside: [
      "Solutions for everyday objects",
      "Resin 3D printing",
      "Mold making",
      "Plaster and epoxy casting",
      "Prototypes and small batches",
    ],
    proof: "Our mold maker frame and the snap-on chess set.",
    start: "One prototype",
    startText: "Bring a sketch. Get one object you can hold.",
    need: "making",
  },
  {
    id: "engineering",
    name: "Engineering",
    short: "Screens and NFC",
    color: "#fb923c",
    lead: "We put screens and NFC inside things that never had them.",
    inside: [
      "Screens built into clothing and objects",
      "NFC tags that open stories, pages and games",
      "Smart toys",
      "Installations",
    ],
    proof:
      "A working screen in a fashion designer's jacket, and NFC chess pieces.",
    start: "One integrated sample",
    startText: "Your object, with one screen or one tag working inside it.",
    need: "integration",
  },
  {
    id: "education",
    name: "Education",
    short: "Games and workshops",
    color: "#f8574a",
    lead: "We design games and run workshops where people learn by making.",
    inside: [
      "Educational games",
      "Casting and making workshops",
      "Live role-play events",
      "Programmes for schools, clubs and kids",
    ],
    proof:
      "Chess-casting workshops in Tbilisi. Our founder has also run games and workshops for children in Poland, Sweden and Belgium.",
    start: "One workshop",
    startText:
      "One group, one session, and everyone takes home what they made.",
    need: "workshop",
  },
];

export const STEPS = [
  { name: "Hear", text: "Your wishes, your people, your limits." },
  { name: "Distill", text: "One sentence of vision and a taste board." },
  { name: "Design", text: "Identity, visuals, spaces, screens." },
  { name: "Engineer", text: "A prototype, on screen and in your hand." },
  { name: "Hand over", text: "Files, products and training. All yours." },
];

export const WORKSHOP = {
  printer: "Elegoo Saturn 4 Ultra, 12K",
  volume: "218.8 × 122.8 × 220 mm",
  resin: "Elegoo ABS-like Resin V3.0+",
  colors: [
    { name: "Translucent", value: "rgba(226,240,245,0.55)" },
    { name: "Clear red", value: "rgba(225,29,46,0.72)" },
    { name: "Clear blue", value: "rgba(37,99,235,0.72)" },
    { name: "Clear green", value: "rgba(22,163,74,0.72)" },
  ],
};

export const MILESTONES = [
  {
    year: "2023",
    text: "Social Impact Award Georgia, finalist with Chessteros",
  },
  { year: "2024", text: "BTU Pre-Accelerator" },
];

export const CERTIFICATIONS = [
  { name: "UX Design", by: "Google" },
  { name: "Agile Project Management", by: "Google" },
  { name: "Responsive Web Design", by: "freeCodeCamp" },
  {
    name: "Fundamental Neuroscience for Neuroimaging",
    by: "Johns Hopkins University",
  },
  { name: "Digital Societies", by: "Dortmund" },
];

// The film strip on the Projects page, in order. `kind` picks what the frame
// shows: "video" (a YouTube id, with a poster), "link" (a picture that opens
// `url`), "phones" (three phone screens), "nfc", "docs" or "site".
// `aspect` is width / height. `for` lists audience ids (see AUDIENCES).
export const PROJECTS = [
  {
    id: "chessteros",
    name: "Chessteros at Social Impact Award",
    kind: "video",
    video: "4DtEdrfXQpY",
    poster: "https://i.ytimg.com/vi/4DtEdrfXQpY/maxresdefault.jpg",
    aspect: 16 / 9,
    problem: "Chess clubs lose children who find the game dry.",
    made: "A chess club built on clans, houses and pieces children cast themselves.",
    result: "Finalist, Social Impact Award Georgia 2023.",
    for: ["schools", "clubs", "ngo", "government"],
  },
  {
    // The designer's name stays off the site until they agree to it.
    id: "screen-apparel",
    name: "A jacket with a screen in it",
    kind: "video",
    video: "6Lw3BArAClk",
    poster: "images/projects/screen-apparel.jpg",
    aspect: 9 / 16,
    problem: "A fashion designer wanted clothing that could speak.",
    made: "A working screen built into the garment.",
    result: "The piece plays video on the rail.",
    for: ["fashion", "creators", "companies"],
  },
  {
    id: "snap-on-chess",
    name: "Snap-on chess set",
    kind: "video",
    video: "kJYP7SXrrAY",
    poster: "images/projects/snap-on-chess.jpg",
    aspect: 9 / 16,
    problem: "Every chess set tells the same story.",
    made: "Pieces you snap your own hero onto, cast in our molds, with a tap that opens a web app.",
    result: "One set, as many stories as there are players.",
    for: ["schools", "clubs", "creators", "companies"],
  },
  {
    id: "wishing-tree",
    name: "The Wishing Tree chess set",
    kind: "video",
    video: "qKHfPNnUMBk",
    poster: "images/projects/wishing-tree.jpg",
    aspect: 9 / 16,
    problem: "A novel read for school is quickly forgotten.",
    made: "A chess set where every piece is a character from Giorgi Leonidze's The Wishing Tree, printed in resin and finished by hand.",
    result: "Every game becomes a small literature lesson.",
    for: ["schools", "clubs", "ngo", "government", "creators"],
  },
  {
    id: "sigurd-king",
    name: "Sigurd, a king from a saga",
    kind: "video",
    video: "ccV70zzur8c",
    poster: "images/projects/sigurd-king.jpg",
    aspect: 9 / 16,
    problem: "A chess king rarely has a story.",
    made: "A king carved with the Völsunga saga. His crown comes off as a ring, and his cross is a sword that slides out.",
    result: "Designed on screen, then printed in resin.",
    for: ["creators", "companies", "clubs", "fashion"],
  },
  {
    id: "mold-frame",
    name: "Mold maker frame",
    kind: "video",
    video: "VbjNIbIT4CU",
    poster: "images/projects/mold-frame.jpg",
    aspect: 9 / 16,
    problem: "Good molds are slow and messy to set up.",
    made: "A resin-printed frame that holds both halves of a mold.",
    result: "We cast our own pieces with it.",
    for: ["creators", "companies", "fashion"],
  },
  {
    id: "nfc-street",
    name: "Polypore Warriors",
    kind: "nfc",
    aspect: 4 / 3,
    problem: "Street art is easy to walk past.",
    made: "NFC installations in the street that answer a phone's tap.",
    result: "The wall opens a story in your hand.",
    for: ["companies", "government", "ngo", "creators"],
  },
  {
    id: "souvenir-host",
    name: "A souvenir that hosts you",
    kind: "phones",
    screens: [
      "images/projects/host-explore.webp",
      "images/projects/host-home.webp",
      "images/projects/host-georgian.webp",
    ],
    aspect: 4 / 3,
    problem: "Most souvenirs go quiet on the shelf.",
    made: "One tap on its NFC sticker opens a host, Shota Rustaveli, with sights, food, toasts and first words in Georgian.",
    result: "A working demo, made for souvenir makers and shops.",
    for: ["companies", "government", "ngo"],
  },
  {
    id: "winehead",
    name: "WineHead",
    kind: "link",
    url: "https://beautiful-fox-28ecbc.netlify.app/wineHead-gvinovkakhuro",
    poster: "images/projects/winehead.jpg",
    aspect: 4 / 3,
    problem: "A gift bottle is forgotten once it is empty.",
    made: "Handmade characters for wine bottles, with a page where they sing and give a toast.",
    result: "Guests can add their own toast and photos.",
    for: ["companies", "creators"],
  },
  {
    id: "documents",
    name: "Documents that win trust",
    kind: "docs",
    aspect: 4 / 3,
    problem: "Strong organisations often send weak documents.",
    made: "Capability statements, profiles and decks, written and designed together.",
    result:
      "These pages are samples for an invented company. Client work stays private.",
    for: ["government", "ngo", "companies"],
  },
  {
    id: "website",
    name: "This website",
    kind: "site",
    to: "/",
    aspect: 1,
    problem: "A studio page usually looks like every other studio page.",
    made: "A 3D story you scroll through, from a cube in space to a planet with one rose.",
    result: "You are inside it.",
    for: ["creators", "fashion", "companies", "schools", "clubs"],
  },
];

// Who sees the Chessteros presentation before the film strip.
export const CHESSTEROS_FOR = ["schools", "clubs", "ngo", "government"];

// Chips on the contact form. /contact?need=<id> preselects one.
export const NEEDS = [
  { id: "website", label: "Website" },
  { id: "design", label: "Vision and design" },
  { id: "proposal", label: "Proposal or grant" },
  { id: "making", label: "Making" },
  { id: "integration", label: "Screen or NFC" },
  { id: "workshop", label: "Workshop" },
  { id: "capability", label: "Capability statement" },
];
