// The Government page, in English and Georgian. Keep the two in step.
//
// LEGAL_ENTITY: DIYB is not a registered company yet. Once it is, fill this in
// (for example { name: "DIYB LLC", id: "405…" }) and the page shows it in
// place of the "not registered yet" note.
export const LEGAL_ENTITY = null;

// Codes from the EU's Common Procurement Vocabulary.
const CPV = [
  ["79822500-7", "Graphic design services", "გრაფიკული დიზაინის მომსახურება"],
  ["72413000-8", "Website design services", "ვებსაიტების დიზაინის მომსახურება"],
  ["79341000-6", "Advertising services", "სარეკლამო მომსახურება"],
  [
    "79413000-2",
    "Marketing management consultancy",
    "მარკეტინგის მართვის საკონსულტაციო მომსახურება",
  ],
  ["80500000-9", "Training services", "სასწავლო მომსახურება"],
  ["79952000-2", "Event services", "ღონისძიებების მომსახურება"],
];

export const GOVERNMENT = {
  en: {
    title: "For government and public programmes",
    intro:
      "Design, documents, workshops and installations for agencies, municipalities, donors and NGOs. Clear scope, fixed deliverables, one team from first draft to handover.",
    request: "Request a capability statement",
    packagesTitle: "Packages with fixed deliverables",
    packages: [
      {
        name: "Visibility materials",
        text: "For programmes that must show their work.",
        items: ["Design concept", "Print-ready files", "Digital versions", "Usage guide"],
      },
      {
        name: "Identity and website",
        text: "For a new agency, project or campaign.",
        items: ["Logo and guidelines", "Accessible website", "Content", "Staff training"],
      },
      {
        name: "Workshops",
        text: "For schools, youth and community programmes.",
        items: ["Session plan", "Materials", "Facilitation", "Short report"],
      },
      {
        name: "Installations",
        text: "For public spaces, museums and events.",
        items: ["Concept", "Working prototype", "Build with screens or NFC", "Maintenance notes"],
      },
    ],
    writingTitle: "Proposal and grant writing",
    writing:
      "We write and design tender responses, grant applications, capability statements and company profiles. Our founder has written proposals for US federal tenders.",
    samplesNote:
      "Sample pages for an invented company, with invented numbers. We never show client documents.",
    factsTitle: "Facts for evaluators",
    facts: [
      ["Studio", "DIYB, Door Inside Your Brain Studio"],
      ["Based in", "Tbilisi, Georgia"],
      ["Recognition", "Social Impact Award Georgia 2023, finalist"],
      ["Certifications", "Google UX Design, Google Agile Project Management"],
    ],
    entityLabel: "Legal entity",
    entityNone:
      "Not registered yet. The company name and ID code will be published here after registration.",
    cpvTitle: "CPV codes that match our work",
    cpv: CPV.map(([code, en]) => [code, en]),
    closing: "Tell us about the tender, the programme or the problem.",
  },
  ka: {
    title: "სახელმწიფო უწყებებისა და საჯარო პროგრამებისთვის",
    intro:
      "დიზაინი, დოკუმენტები, ვორქშოფები და ინსტალაციები უწყებებისთვის, მუნიციპალიტეტებისთვის, დონორებისა და არასამთავრობო ორგანიზაციებისთვის. მკაფიო სამუშაო, წინასწარ განსაზღვრული შედეგები და ერთი გუნდი პირველი მონახაზიდან ჩაბარებამდე.",
    request: "მოითხოვეთ შესაძლებლობების აღწერა",
    packagesTitle: "პაკეტები განსაზღვრული შედეგებით",
    packages: [
      {
        name: "ვიზუალური მასალები",
        text: "პროგრამებისთვის, რომლებმაც თავიანთი საქმე უნდა აჩვენონ.",
        items: ["დიზაინის კონცეფცია", "საბეჭდი ფაილები", "ციფრული ვერსიები", "გამოყენების ინსტრუქცია"],
      },
      {
        name: "იდენტობა და ვებსაიტი",
        text: "ახალი უწყების, პროექტის ან კამპანიისთვის.",
        items: ["ლოგო და წესები", "ხელმისაწვდომი ვებსაიტი", "შინაარსი", "თანამშრომლების ტრენინგი"],
      },
      {
        name: "ვორქშოფები",
        text: "სკოლებისთვის, ახალგაზრდული და სათემო პროგრამებისთვის.",
        items: ["შეხვედრის გეგმა", "მასალები", "ჩატარება", "მოკლე ანგარიში"],
      },
      {
        name: "ინსტალაციები",
        text: "საჯარო სივრცეებისთვის, მუზეუმებისა და ღონისძიებებისთვის.",
        items: ["კონცეფცია", "მოქმედი პროტოტიპი", "აწყობა ეკრანებით ან NFC-ით", "მოვლის ინსტრუქცია"],
      },
    ],
    writingTitle: "სატენდერო და საგრანტო განაცხადები",
    writing:
      "ვწერთ და ვაფორმებთ სატენდერო წინადადებებს, საგრანტო განაცხადებს, შესაძლებლობების აღწერასა და კომპანიის პროფილს. ჩვენს დამფუძნებელს აშშ-ის ფედერალური ტენდერებისთვის წინადადებების წერის გამოცდილება აქვს.",
    samplesNote:
      "ნიმუშები გამოგონილი კომპანიისთვის, გამოგონილი ციფრებით. კლიენტების დოკუმენტებს არასოდეს ვაჩვენებთ.",
    factsTitle: "ინფორმაცია შემფასებლებისთვის",
    facts: [
      ["სტუდია", "DIYB, Door Inside Your Brain Studio"],
      ["მდებარეობა", "თბილისი, საქართველო"],
      ["აღიარება", "Social Impact Award Georgia 2023, ფინალისტი"],
      ["სერტიფიკატები", "Google UX Design, Google Agile Project Management"],
    ],
    entityLabel: "იურიდიული პირი",
    entityNone:
      "ჯერ არ არის რეგისტრირებული. კომპანიის სახელწოდება და საიდენტიფიკაციო კოდი აქ რეგისტრაციის შემდეგ გამოქვეყნდება.",
    cpvTitle: "CPV კოდები, რომლებიც ჩვენს საქმიანობას შეესაბამება",
    cpv: CPV.map(([code, , ka]) => [code, ka]),
    closing: "მოგვიყევით ტენდერის, პროგრამის ან პრობლემის შესახებ.",
  },
};
