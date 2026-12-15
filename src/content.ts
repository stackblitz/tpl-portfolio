export const profile = {
  name: "Evan Rhodes",
  email: "hello@evanrhodes.design",
  location: "Portland, OR",
  status: "Available for work",
  bio: "I’m Evan, an independent designer in Portland, Oregon. I build identities, packaging and websites for small teams, from a two-person architecture practice to a soda company with its first retail order.",
  approach:
    "I started in print. Even on a screen, I like to start with a sketch, a few words and a very small set of colors.",
  experience: [
    ["Independent designer", "Freelance", "2023 — Present"],
    ["Senior designer", "Northbank Office", "2020 — 2023"],
    ["Graphic designer", "Studio Fir", "2017 — 2020"],
  ],
};

export const projects = [
  {
    id: "ridgeline",
    name: "Ridgeline",
    type: "Brand identity, Web design",
    year: "2026",
    alt: "Pair of trail guide covers",
    brief:
      "A guiding collective in the Cascades needed one place to compare its weekend trips. Guests had been stitching together routes and equipment lists from six separate PDFs.",
    solution:
      "I drew a trail mark from three climbing lines and built the site around a consistent route card. Distance, elevation and difficulty come first. A printable packing list travels with each booking.",
    gallery: [
      "McNeil Point — website",
      "Route booklet",
      "Studio cards",
      "Symbol study",
      "Pocket trail card",
    ],
  },
  {
    id: "pulp",
    name: "Pulp",
    type: "Packaging, Art direction",
    year: "2026",
    alt: "Pink grapefruit soda can",
    brief:
      "Pulp started as a house soda at a Portland sandwich counter. Its first wholesale order needed a can that regulars could spot through a refrigerator door.",
    solution:
      "I carried the slant of the hand-painted menu into the lettering. A single citrus cutaway and a vivid ink color identify the flavor, leaving room for the name to wrap around the can.",
    gallery: [
      "Pink Grapefruit — website",
      "Wholesale catalog",
      "Studio cards",
      "Symbol study",
      "Shelf label",
    ],
  },
  {
    id: "field-office",
    name: "Field Office",
    type: "Strategy, Web design",
    year: "2025",
    alt: "Architecture studio stationery",
    brief:
      "Two architects had a decade of projects and no easy way to pair exterior photographs with plans. Their new site needed to serve homeowners and planning teams alike.",
    solution:
      "I designed a quiet project index and a two-column reader. Each floor plan sits beside the corresponding photograph, with a shared caption that keeps the pairing intact on phones.",
    gallery: [
      "Courtyard House — website",
      "Project monograph",
      "Studio cards",
      "Symbol study",
      "Drawing slip",
    ],
  },
  {
    id: "tone",
    name: "Tone",
    type: "Visual identity, Digital",
    year: "2025",
    alt: "Audio test record and sleeve",
    brief:
      "Tone makes headphones with replaceable parts. Its launch store needed to explain how to change the cushions and cable without turning the product page into a manual.",
    solution:
      "I used a circular motif from the ear cups to label the replaceable parts. The same numbered markers link product photos, the printed guide and the spare parts store.",
    gallery: [
      "Ear cushion — website",
      "Repair handbook",
      "Studio cards",
      "Symbol study",
      "Parts label",
    ],
  },
  {
    id: "night-splice",
    name: "Night Splice",
    type: "Campaign, Print design",
    year: "2025",
    alt: "Screening poster series",
    brief:
      "A 16 mm film club needed a monthly poster that worked on a lobby wall and in a small listing on a phone.",
    solution:
      "I turned a film frame into a rotating sequence of squares. The club can change the angle for each screening without rebuilding the layout.",
    gallery: [
      "After Hours — website",
      "Season program",
      "Studio cards",
      "Symbol study",
      "Admission ticket",
    ],
  },
  {
    id: "stem-post",
    name: "Stem Post",
    type: "Brand identity, Packaging",
    year: "2024",
    alt: "Flower delivery box",
    brief:
      "A flower grower ships short runs of one variety at a time. Each delivery needed a way to identify the stems before the box was opened.",
    solution:
      "A nine-petal stamp marks the lid. A printed band carries the variety, season and stem count, so the grower can use one box for the whole year.",
    gallery: [
      "Wild Sweet Pea — website",
      "Grower’s guide",
      "Studio cards",
      "Symbol study",
      "Bundle label",
    ],
  },
];
export type Project = (typeof projects)[number];
