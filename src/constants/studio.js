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
// of the "Door Inside Your Brain" artwork.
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

// Everything on the Projects page, in order. Each one gets a thumbnail there and
// a page of its own at /projects/<id>. `kind` picks the picture: "video" (a
// YouTube id, with a poster), "link" (a picture that opens `url`), "phones"
// (three phone screens), "nfc", "docs", "site" or "app" (Chessteros, whose page
// is ChessterosPitch.jsx). `type` is the line under the name. `aspect` is
// width / height of the picture on the project's own page, `crop` frames it on the
// thumbnail.
export const PROJECTS = [
  {
    id: "chessteros",
    name: "Chessteros",
    type: "A learning world for children",
    kind: "app",
  },
  {
    id: "chessteros-award",
    name: "Chessteros at Social Impact Award",
    type: "Education, film",
    kind: "video",
    video: "4DtEdrfXQpY",
    poster: "images/projects/chessteros-award.jpg",
    aspect: 16 / 9,
    problem: "Chess clubs lose children who find the game dry.",
    made: "A chess club built on clans, houses and pieces children cast themselves.",
    result: "Finalist, Social Impact Award Georgia 2023.",
  },
  {
    // The designer's name stays off the site until they agree to it.
    id: "screen-apparel",
    name: "A jacket with a screen in it",
    type: "Fashion, engineering",
    kind: "video",
    video: "6Lw3BArAClk",
    poster: "images/projects/screen-apparel.jpg",
    aspect: 9 / 16,
    problem: "A fashion designer wanted clothing that could speak.",
    made: "A working screen built into the garment.",
    result: "The piece plays video on the rail.",
  },
  {
    id: "snap-on-chess",
    name: "Snap-on chess set",
    type: "Toy, molds and casting",
    kind: "video",
    video: "kJYP7SXrrAY",
    poster: "images/projects/snap-on-chess.jpg",
    crop: {
      objectPosition: "50% 0",
      transform: "scale(1.28)",
      transformOrigin: "50% 0",
    },
    aspect: 9 / 16,
    problem: "Every chess set tells the same story.",
    made: "Pieces you snap your own hero onto, cast in our molds, with a tap that opens a web app.",
    result: "One set, as many stories as there are players.",
  },
  {
    id: "wishing-tree",
    name: "The Wishing Tree chess set",
    type: "Literature, 3D printing",
    kind: "video",
    video: "qKHfPNnUMBk",
    poster: "images/projects/wishing-tree.jpg",
    aspect: 9 / 16,
    problem: "A novel read for school is quickly forgotten.",
    made: "A chess set where every piece is a character from Giorgi Leonidze's The Wishing Tree, printed in resin and finished by hand.",
    result: "Every game becomes a small literature lesson.",
  },
  {
    id: "sigurd-king",
    name: "Sigurd, a king from a saga",
    type: "Sculpture, 3D printing",
    kind: "video",
    video: "ccV70zzur8c",
    poster: "images/projects/sigurd-king.jpg",
    crop: { objectPosition: "50% 0" },
    aspect: 9 / 16,
    problem: "A chess king rarely has a story.",
    made: "A king carved with the Völsunga saga. His crown comes off as a ring, and his cross is a sword that slides out.",
    result: "Designed on screen, then printed in resin.",
  },
  {
    id: "mold-frame",
    name: "Mold maker frame",
    type: "Workshop tool",
    kind: "video",
    video: "VbjNIbIT4CU",
    poster: "images/projects/mold-frame.jpg",
    crop: {
      objectPosition: "50% 0",
      transform: "scale(1.28)",
      transformOrigin: "50% 0",
    },
    aspect: 9 / 16,
    problem: "Good molds are slow and messy to set up.",
    made: "A resin-printed frame that holds both halves of a mold.",
    result: "We cast our own pieces with it.",
  },
  {
    id: "nfc-street",
    name: "Polypore Warriors",
    type: "Street art, NFC",
    kind: "nfc",
    aspect: 4 / 3,
    problem: "Street art is easy to walk past.",
    made: "NFC installations in the street that answer a phone's tap.",
    result: "The wall opens a story in your hand.",
  },
  {
    id: "souvenir-host",
    name: "A souvenir that hosts you",
    type: "Phone app, NFC",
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
  },
  {
    id: "winehead",
    name: "WineHead",
    type: "Gifts, web page",
    kind: "link",
    url: "https://beautiful-fox-28ecbc.netlify.app/wineHead-gvinovkakhuro",
    poster: "images/projects/winehead.jpg",
    crop: { objectPosition: "14% 50%" },
    aspect: 4 / 3,
    problem: "A gift bottle is forgotten once it is empty.",
    made: "Handmade characters for wine bottles, with a page where they sing and give a toast.",
    result: "Guests can add their own toast and photos.",
  },
  {
    id: "documents",
    name: "Documents that win trust",
    type: "Writing, design",
    kind: "docs",
    to: "/government#samples",
    toLabel: "See the sample pages",
    aspect: 4 / 3,
    problem: "Strong organisations often send weak documents.",
    made: "Capability statements, profiles and decks, written and designed together.",
    result:
      "These pages are samples for an invented company. Client work stays private.",
  },
  {
    id: "website",
    name: "This website",
    type: "3D web",
    kind: "site",
    poster: "cube-face.webp",
    to: "/",
    toLabel: "Go to the start",
    aspect: 1,
    problem: "A studio page usually looks like every other studio page.",
    made: "A 3D story you scroll through, from a cube in space to a planet with one rose.",
    result: "You are inside it.",
  },
];
